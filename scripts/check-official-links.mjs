import { readFile } from "node:fs/promises";

const files = ["data/official-links.ts", "data/glossary.ts"];
const urls = new Set();

for (const file of files) {
  const source = await readFile(new URL(`../${file}`, import.meta.url), "utf8");
  for (const match of source.matchAll(/https:\/\/www\.city\.takarazuka\.hyogo\.jp\/[A-Za-z0-9_./-]+/g)) {
    urls.add(match[0]);
  }
}

let failed = false;
for (const url of [...urls].sort()) {
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "TakarazukaSupportNaviLinkCheck/1.0" },
      signal: AbortSignal.timeout(15000),
    });
    console.log(`${response.status}\t${url}`);
    if (!response.ok) failed = true;
  } catch (error) {
    failed = true;
    console.error(`ERROR\t${url}\t${error instanceof Error ? error.message : error}`);
  }
}

if (failed) process.exitCode = 1;
