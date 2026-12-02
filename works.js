/*
  作品リスト ─ ここを書きかえると、Works の一覧と作品ページが変わります。
  ※ 書きかえたあとは、作品ページを作り直すために
     python _tools/build_work_pages.py   を実行します（Claudeに頼めばOK）。

  id       : 作品ページのファイル名（works/◯◯.html）
  title    : 作品名      en : 英語のサブタイトル（なくてもOK）
  type     : "self"（自主制作） または "client"（依頼制作）
  date     : "2026/10" の形
  duration : 長さ（例 "1:00"）
  orientation : "landscape"（横） / "portrait"（縦）
  poster   : サムネイル画像
  video    : サイト内の動画       tiktok : TikTok埋め込みのID（videoの代わり）
  tools    : 使用ツール
  description : 作品ページの説明文（なくてもOK）
  award    : 受賞（ハンコになります）
  extras   : 同じページにのせる別バージョン
*/
window.WORKS = [
  {
    "id": "yamada",
    "title": "山田くんの遅刻の理由",
    "en": "Why Yamada Was Late",
    "type": "self",
    "date": "2026/10",
    "duration": "1:00",
    "orientation": "landscape",
    "poster": "assets/works/yamada/poster.jpg",
    "video": "assets/works/yamada/yamada.mp4",
    "tools": ["Higgsfield", "ElevenLabs", "Pollo AI"],
    "description": "MakeAI主催・PolloAI協賛の「動画AIハッカソン2026」で、3位をいただいた自主制作のショートアニメーションです。",
    "award": {
      "rank": "3位", "rankEn": "3RD PLACE",
      "ring": "動画AIハッカソン2026 ✦ MakeAI主催 ✦ sponsored by PolloAI ✦ ",
      "org": "MakeAI主催 sponsored by PolloAI",
      "name": "動画AIハッカソン2026", "result": "3位"
    },
    "extras": [
      {
        "label": "BRUSH-UP VERSION",
        "title": "2分にブラッシュアップしたバージョン",
        "date": "2026/11",
        "duration": "2:06",
        "poster": "assets/works/yamada/poster-2min.jpg",
        "video": "assets/works/yamada/yamada-2min.mp4",
        "tools": ["Higgsfield", "ElevenLabs"]
      }
    ]
  },
  {
    "id": "greenlight",
    "title": "GREENLIGHT ～ALL OF ME　IDEA MEETING～｜Trailer",
    "type": "self",
    "date": "2026/12",
    "duration": "1:14",
    "orientation": "landscape",
    "poster": "assets/works/greenlight/poster.jpg",
    "video": "assets/works/greenlight/greenlight.mp4",
    "tools": ["ElevenLabs", "Higgsfield"],
    "description": "ElevenLabsのコンテスト「Year of More」に向けて制作した予告編です。"
  },
  {
    "id": "kame",
    "title": "かめとうさぎと勝負",
    "type": "self",
    "date": "2026/11",
    "duration": "1:30",
    "orientation": "landscape",
    "poster": "assets/works/kame/poster.jpg",
    "video": "assets/works/kame/kame.mp4",
    "tools": ["TapNow", "ElevenLabs"]
  },
  {
    "id": "vampire",
    "title": "ヴァンパイアのとある一日",
    "type": "self",
    "date": "2026/10",
    "duration": "1:21",
    "orientation": "landscape",
    "poster": "assets/works/vampire/poster.jpg",
    "video": "assets/works/vampire/vampire.mp4",
    "tools": ["SousakuAI", "ElevenLabs"],
    "description": "SousakuAIの「Halloween Creation Cup 2026」で、Sousaku特別賞をいただいた作品です。",
    "award": {
      "rank": "特別賞", "rankEn": "SPECIAL AWARD",
      "ring": "Halloween Creation Cup 2026 ✦ SousakuAI ✦ ",
      "org": "Halloween Creation Cup 2026｜SousakuAI",
      "name": "Sousaku特別賞", "result": "受賞"
    }
  },
  {
    "id": "newtake",
    "title": "Newtake PR動画",
    "type": "client",
    "date": "2026/11",
    "duration": "1:28",
    "orientation": "portrait",
    "poster": "assets/works/newtake/poster.jpg",
    "video": "assets/works/newtake/newtake.mp4",
    "tools": ["Newtake"],
    "description": "AI動画制作ツール「Newtake」のPR動画として制作しました。"
  },
  {
    "id": "flova",
    "title": "Flova AI PR動画",
    "en": "Flova 1.5",
    "type": "client",
    "date": "2026/11",
    "duration": "1:22",
    "orientation": "portrait",
    "poster": "assets/works/flova/poster.jpg",
    "tiktok": "7713944450849983752",
    "tools": ["Flova AI"],
    "description": "AI動画制作ツール「Flova AI」の新バージョン「Flova 1.5」のPR動画として制作しました。Amazonの商品リンク1つから、エチケットブラシの広告動画を作っています。"
  }
];
