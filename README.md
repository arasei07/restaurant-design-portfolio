# Restaurant Design Portfolio

飲食店のデザインサンプル5種とWeb制作サービス紹介を、React・Vite・TypeScriptでまとめた6ページのサイトです。

## 起動

Node.js 22以降を用意し、このフォルダで実行します。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## ページと編集箇所

- `/` — TRATTORIA LUMINA（`src/italian.tsx` / `src/italian.css`）
- `/cafe/` — mori coffee（`src/cafe.tsx` / `src/cafe.css`）
- `/chinese/` — 華龍楼（`src/chinese.tsx` / `src/chinese.css`）
- `/izakaya/` — 酒と肴 よいどころ（`src/izakaya.tsx` / `src/izakaya.css`）
- `/ramen/` — 麺処 焔（`src/ramen.tsx` / `src/ramen.css`）
- `/creative/` — CREATIVE WEB DESIGN（`src/creative.tsx` / `src/creative.css`）

メニュー名・価格・文章は上記TSX、共通の切り替えと架空店舗の表記は `src/shared.tsx` にあります。写真は `public/images/<ページ名>/`、メタ情報は各ページのHTMLを編集します。写真を変更するときはTSX内の代替テキストとOGPも確認してください。写真の詳細は [IMAGE_GUIDE.md](IMAGE_GUIDE.md) にあります。

## GitHub・Vercel

このディレクトリをルートとする専用リポジトリを使用します。VercelでGitHubリポジトリを連携し、Framework PresetをVite、Build Commandを `npm run build`、Output Directoryを `dist` とします。ソースの `vercel.json` にも設定済みです。公開時は受注・サービス紹介に対応する利用プランを確認してください。公開済みプロジェクトに連携すると、`main` へのpushで本番が更新されます。

`dist` 内に6ページのHTMLを個別に出力します。別の静的ホスティングではディレクトリごとに `index.html` を配信する設定を利用してください。イタリアンの元サイトは専用のバックアップZIPに保存し、ZIPはGitで追跡しません。

## フォント

各ページで別のGoogle Fontsファミリーを読み込み、`display=swap` を指定しています。 [Google Fontsのライセンスと利用条件](https://developers.google.com/fonts/faq)
