# ぐりこヤタヌプリ

glico800 が作ったヤタヌプリ（a.k.a. クソアプリ）のまとめサイト。
ヤタヌプリ（Yatanuppli）は「役立たぬアプリ」の略。

https://glico800.github.io/yatanuppli/

## アプリの追加

`apps.js` の `window.APPS` に1件追加するだけ。push すれば数分で反映される。

```js
{
  name: "アプリ名",              // 検索の対象
  description: "簡単な説明",
  url: "https://glico800.github.io/xxx/",
  image: "https://glico800.github.io/xxx/ogp.png", // OGP画像（1200×630）
},
```

## ローカルで確認

ビルド不要。`index.html` をブラウザで開くか、ローカルサーバーで配信する。

```bash
python3 -m http.server 8000
```

## ファイル

| ファイル | 役割 |
| --- | --- |
| `index.html` | ページ本体 |
| `apps.js` | 掲載アプリの一覧 |
| `main.js` | カードの生成とアプリ名での絞り込み |
| `style.css` | 2カラムのカードデザイン |
