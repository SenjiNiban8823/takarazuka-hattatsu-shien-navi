# たからづか発達支援ナビ

宝塚市で子どもの発達支援に関する公式情報を探すための、非公式な案内サイトです。

## 開発

```powershell
npm install
npm run dev
```

## 検査と静的出力

```powershell
npm run check
npm run check:links
```

`npm run check` は、コード検査、型検査、静的ビルド、主要ページのLighthouse監査を実行します。成功すると静的サイトが `out/` に出力され、監査結果が `reports/lighthouse-summary.json` に保存されます。

## 配置

Cloudflare Workersでは次のように設定します。

- ビルド・公開コマンド: `npm run deploy`
- バージョンコマンド: `npx wrangler versions upload`
- Node.js: 24系

GitHubの `main` ブランチをCloudflare Workers Buildsへ接続すると、更新のたびに自動公開できます。

CLIを使う具体的な公開手順は `DEPLOYMENT.md` を参照してください。

## 情報更新

- 公式リンク: `data/official-links.ts`
- 用語集: `data/glossary.ts`
- 共通の最終確認日: `data/site.ts`

掲載内容を変更するときは、出典URLと最終確認日も更新し、公開前に公式ページを人が確認します。詳しい手順は `OPERATIONS.md` を参照してください。
