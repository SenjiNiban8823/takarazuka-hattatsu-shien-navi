# Cloudflare Workers公開手順

## 初回のみ

```powershell
npx wrangler login
```

ブラウザでCloudflareへの接続を許可します。認証情報はリポジトリへ保存しません。

## 公開前確認

```powershell
npm install
npm run check
npm run check:links
```

すべて成功したことを確認してから公開します。

## 公開

```powershell
npm run deploy
```

初回はプロジェクト作成の確認が表示される場合があります。公開後は、発行された `pages.dev` URLで次を確認します。

- トップ、公式リンク集、用語集、免責事項、更新情報が開く。
- 用語検索が動く。
- 外部の公式リンクが開く。
- スマートフォン幅で横スクロールが発生しない。
- レスポンスに `public/_headers` で指定したセキュリティヘッダーが含まれる。

## Cloudflare管理画面から自動公開する場合

- GitHubリポジトリ: `SenjiNiban8823/takarazuka-hattatsu-shien-navi`
- ブランチ: `main`
- Build command: `npm run deploy`
- Version command: `npx wrangler versions upload`
- Node.js version: `24`

更新を `main` へ送ると、CloudflareがビルドしてWorker `kt` へ公開します。
