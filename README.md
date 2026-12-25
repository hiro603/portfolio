# portfolio

Web デザイナー・コーダー hiro のポートフォリオサイトです。

https://webhiro.com

## 使っている技術

- HTML / SCSS（FLOCSS × BEM、デザイントークン）
- JavaScript（ES Modules）、GSAP（`prefers-reduced-motion` に対応）
- お問い合わせフォームは PHP（PHPMailer + SMTP）

ビルドツールは使わず、Sass で CSS を書き出しています。

## 構成

| パス | 内容 |
| --- | --- |
| `index.html` | トップページ |
| `works/` | 制作実績のケーススタディ |
| `demo/` | 実績のデモ |
| `estimate/` | 料金シミュレーター |
| `contact/` | お問い合わせフォーム |
| `assets/` | SCSS・CSS・JS・画像 |
| `tests/` | 料金シミュレーターの計算のテスト |

## 開発

```sh
npm install
npm run dev          # Sass の監視とローカルサーバー（http://localhost:5500）
npm run sass:build   # 本番用の CSS を書き出す
node --test tests/*.test.mjs
```

lint は `npm run lint:js` / `lint:css` / `lint:html` です。

## 公開

本番は FTP で手動アップロードしています。フォームの設定ファイル（`contact/mailform/config.php`）は秘密情報を含むため、リポジトリには入れていません。

実績は受注した案件ではなく、自分で設定を作って制作した架空の案件と、自作の Web アプリです。
