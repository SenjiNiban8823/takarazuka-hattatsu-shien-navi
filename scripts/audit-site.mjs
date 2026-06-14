import http from "node:http";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../out");
const reportDir = path.resolve(root, "../reports");
const routes = ["/", "/first-guide/", "/official-links/", "/glossary/", "/disclaimer/", "/updates/"];
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

async function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = decoded.endsWith("/") ? `${decoded}index.html` : decoded;
  const candidates = [relative, relative.replace(/\.__PAGE__\.txt$/, "/__PAGE__.txt")];
  for (const item of candidates) {
    const candidate = path.resolve(root, `.${item}`);
    if (!candidate.startsWith(root)) continue;
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {}
  }
  return null;
}

const server = http.createServer(async (request, response) => {
  const file = await resolveFile(request.url || "/");
  if (!file) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(200, { "content-type": mimeTypes[path.extname(file)] || "application/octet-stream" });
  response.end(await readFile(file));
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
if (!address || typeof address === "string") throw new Error("監査用サーバーを起動できませんでした。");

let chrome;
let profileDir;
try {
  await mkdir(reportDir, { recursive: true });
  profileDir = await mkdtemp(path.join(os.tmpdir(), "takarazuka-lighthouse-"));
  chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless", "--no-sandbox", "--disable-gpu"],
    userDataDir: profileDir,
  });
  const results = [];
  let failed = false;

  for (const route of routes) {
    const runner = await lighthouse(`http://127.0.0.1:${address.port}${route}`, {
      port: chrome.port,
      logLevel: "error",
      output: "json",
      onlyCategories: ["accessibility", "best-practices", "seo"],
    });
    if (!runner?.lhr) throw new Error(`${route} のLighthouse結果を取得できませんでした。`);
    const scores = Object.fromEntries(
      Object.entries(runner.lhr.categories).map(([key, value]) => [key, Math.round((value.score || 0) * 100)]),
    );
    const violations = Object.values(runner.lhr.audits)
      .filter((audit) => audit.score !== null && audit.score < 1 && audit.scoreDisplayMode === "binary")
      .map((audit) => ({
        id: audit.id,
        title: audit.title,
        score: audit.score,
        details: audit.details && "items" in audit.details ? audit.details.items : undefined,
      }));
    results.push({ route, scores, violations });
    if (scores.accessibility < 100 || scores["best-practices"] < 100 || scores.seo < 100) failed = true;
    console.log(`${route}\taccessibility=${scores.accessibility}\tbest-practices=${scores["best-practices"]}\tseo=${scores.seo}`);
  }

  await writeFile(path.join(reportDir, "lighthouse-summary.json"), `${JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2)}\n`);
  if (failed) process.exitCode = 1;
} finally {
  if (chrome) {
    try {
      if (process.platform === "win32") {
        execFileSync("taskkill.exe", ["/PID", String(chrome.pid), "/T", "/F"], { stdio: "ignore", timeout: 15000 });
      } else {
        chrome.process.kill("SIGKILL");
      }
    } catch {
      chrome.process.kill("SIGKILL");
    }
  }
  if (profileDir) {
    await new Promise((resolve) => setTimeout(resolve, 750));
    try {
      await rm(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 });
    } catch (error) {
      if (!(error instanceof Error) || !/EBUSY|EPERM/.test(error.message)) throw error;
    }
  }
  await new Promise((resolve) => server.close(resolve));
}
