# Koei / こうえい ポートフォリオ

HTML・CSS・JSだけの静的サイトです。GitHub Pagesにそのまま置けます。

## ファイル
- `index.html` … ページ本体（プロフィール文・SNSリンク・CPP・フォーム）
- `works.js` … 作品リスト（ここを書きかえると Works が変わる）
- `style.css` … 見た目
- `main.js` … 動き（ローディング・マーモット・タブ・フォーム）
- `stamp.js` … 受賞のハンコ（works.js の award に書くと出る）
- `works/◯◯.html` … 作品ページ（works.js から自動で作る。直接書きかえない）
- `work.js` … 作品ページの動き（ハンコ・リンクコピー）
- `_tools/build_work_pages.py` … works.js を直したら `python _tools/build_work_pages.py` で作品ページを作り直す
- `assets/`
  - `marmot-run-10frames.png` … 走る10コマ（走りの動画から切り出し・背景透過）
  - `marmot-run-4frames.png` … 最初の4コマ版（いまは使っていない）
  - `marmot-stand.png` … 正面立ち（背景透過）
  - `koei-icon.jpg` … About のアイコン（送ったリンクに出る絵は `koei-icon-share.jpg`）
  - `koei-icon-tab.png` … ブラウザのタブに出る小さいアイコン
  - `works/yamada/` … 作品の動画（Web用に軽くしたもの）とサムネイル
  - `previews/` … 作品の短いプレビュー動画やサムネイルを入れる場所

## あとで差し替えるところ
公開したら `_tools/build_work_pages.py` の `SITE_URL` に公開URLを入れて作り直すと、SNSにリンクを貼ったときサムネイルが出ます。

1. **作品**：`works.js` の中身。動画は `assets/works/◯◯/` へ。直したら作品ページを作り直す。
2. **フォームの送信先**：Web3Formsでアクセスキーを取り、`index.html` の `YOUR_ACCESS_KEY_HERE` を置きかえる。
   メールアドレスはコードに書かなくて大丈夫です。

## 手元で見る
`index.html` をダブルクリックでも開けます。
