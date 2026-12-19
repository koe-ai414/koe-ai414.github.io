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
  synopsis : あらすじ（ja＝日本語、en＝英語。段落ごとに分ける）
  description : 作品ページの説明文（なくてもOK）
  entry    : コンテストに応募中などの一言（なくてもOK）
  credits  : 細かいクレジット（映像：◯◯ のように1行ずつ）
  award    : 受賞（ハンコになります。card は Works 一覧でタイトルの下に出す一言。["1行目", "2行目"] で2行に）
  extras   : 同じページにのせる別バージョン
*/
window.WORKS = [
  {
    "id": "christmas",
    "title": "クリスマスプレゼント",
    "en": "Christmas Present",
    "type": "self",
    "date": "2026/12",
    "duration": "2:32",
    "orientation": "landscape",
    "poster": "assets/works/christmas/poster.jpg",
    "video": "assets/works/christmas/christmas.mp4",
    "tools": [
      "AZ8",
      "ElevenLabs"
    ],
    "synopsis": {
      "ja": [
        "クリスマスの夜、プレゼントを配り終えて家に帰ってきたサンタ。",
        "すると、トナカイたちがサンタのためのプレゼントを用意して待っていた。ずっしりと重いその箱の中身とは……？"
      ],
      "en": [
        "On Christmas night, Santa comes home after delivering all the presents.",
        "His reindeer are waiting for him with a present of his own. The box is surprisingly heavy... What could be inside?"
      ]
    },
    "description": "AZ8のコンテストに向けて制作した作品です。"
  },
  {
    "id": "documentary",
    "title": "Documentary Film",
    "type": "self",
    "date": "2026/12",
    "duration": "1:30",
    "orientation": "landscape",
    "poster": "assets/works/documentary/poster.jpg",
    "video": "assets/works/documentary/documentary.mp4",
    "tools": [
      "Higgsfield",
      "ElevenLabs"
    ],
    "synopsis": {
      "ja": [
        "自分のドキュメンタリー映画を撮ってもらえることになった紳士。この日のためにスーツまで仕立てて、張り切って撮影にのぞむ。",
        "ところが撮影の途中で、思いもよらない知らせが届く……。"
      ],
      "en": [
        "A gentleman is delighted that a documentary film is being made about him. He even had a suit custom-made for the occasion.",
        "But in the middle of the shoot, some unexpected news arrives...."
      ]
    },
    "description": "Higgsfieldの48時間AI動画ハッカソン「RUN:TIME」に向けて制作した作品です。"
  },
  {
    "id": "gear",
    "title": "GEAR PROMOTIONのCM",
    "type": "self",
    "date": "2026/12",
    "duration": "1:08",
    "orientation": "landscape",
    "poster": "assets/works/gear/poster.jpg",
    "video": "assets/works/gear/gear.mp4",
    "tools": [
      "Higgsfield",
      "ElevenLabs"
    ],
    "credits": [
      "映像：Higgsfield（画像モデル：Seedream 5.0 Pro／動画モデル：MAGI-2）",
      "音楽：Higgsfield（ElevenLabs Music v2.5）",
      "声・効果音の一部：ElevenLabs"
    ],
    "entry": "Chroma Awards Season 2 応募作品（Ad部門 Experimental & Open Format）",
    "description": "架空のロボットタレント事務所「GEAR PROMOTION」のCMとして制作したショートフィルム。SF映画の撮影現場から始まり、戦っていたロボットが実は俳優だったという展開のあと、事務所の社長が所属するロボットタレントたちを紹介していく。「遠い未来、または近い将来、本当にありそうなロボットのCM」を目指して制作。"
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
    "tools": [
      "ElevenLabs",
      "Higgsfield"
    ],
    "synopsis": {
      "ja": [
        "AI動画コンテストの締め切りまで、残り22時間。それなのに彼は、まだ応募作品のテーマを決められずにいる。",
        "彼の頭の中では、コンテスト作品のテーマを決めるための会議が始まる。",
        "はたして彼は、締め切りまでに作品を完成させられるのか？",
        "本作は予告編として制作しました。画像のほぼすべてをElevenCreativeで生成し、効果音・セリフの声・音楽もすべてElevenCreativeで制作しています。映像の一部もElevenCreativeで生成し、作品の終盤で使用しています。"
      ],
      "en": [
        "Only 22 hours left until the AI video contest deadline, and he still can't settle on a theme for his entry.",
        "Inside his head, a council goes into session to decide the theme of his contest piece.",
        "Will he finish the piece before the deadline?",
        "This piece was made as a trailer. Almost all of the images were generated with ElevenCreative, and all of the sound effects, dialogue voices, and music were produced with ElevenCreative. Part of the video was also generated with ElevenCreative, and it is used toward the end of the piece."
      ]
    },
    "description": "ElevenLabsのコンテスト「Year of More」に向けて制作した予告編です。"
  },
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
    "tools": [
      "Higgsfield",
      "ElevenLabs",
      "Pollo AI"
    ],
    "synopsis": {
      "ja": [
        "山田くんは学校に遅刻した。その日の放課後、先生は職員室で山田くんに遅刻した理由を聞く。その理由が意外なもので.... 山田くんの遅刻の理由とは…？",
        "AI生成の短編コメディ。"
      ],
      "en": [
        "Yamada was late for school. That day, after school, his teacher asks him in the staff room why he was late. The reason turns out to be something completely unexpected.... What was Yamada's reason for being late...?",
        "An AI-generated short comedy."
      ]
    },
    "description": "MakeAI主催・PolloAI協賛の「動画AIハッカソン2026」で、3位をいただいた自主制作のショートアニメーションです。",
    "award": {
      "rank": "3位",
      "rankEn": "3RD PLACE",
      "ring": "動画AIハッカソン2026 ✦ MakeAI主催 ✦ sponsored by PolloAI ✦ ",
      "org": "MakeAI主催 sponsored by PolloAI",
      "name": "動画AIハッカソン2026",
      "result": "3位",
      "card": [
        "MakeAI主催 sponsored by PolloAI",
        "動画AIハッカソン2026　3位"
      ]
    },
    "extras": [
      {
        "label": "BRUSH-UP VERSION",
        "title": "2分にブラッシュアップしたバージョン",
        "date": "2026/11",
        "duration": "2:06",
        "poster": "assets/works/yamada/poster-2min.jpg",
        "video": "assets/works/yamada/yamada-2min.mp4",
        "tools": [
          "Higgsfield",
          "ElevenLabs",
          "Filmora"
        ]
      }
    ]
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
    "tools": [
      "SousakuAI",
      "ElevenLabs"
    ],
    "synopsis": {
      "ja": [
        "大きな館でひとり暮らしをしている、暇を持て余したヴァンパイア。",
        "ある日、あまりにも暇すぎて、とある遊びを始めることに……。"
      ],
      "en": [
        "A vampire with far too much time on his hands lives all alone in a huge mansion.",
        "One day, bored out of his mind, he decides to start a certain little game...."
      ]
    },
    "description": "SousakuAIの「Halloween Creation Cup 2026」で、Sousaku特別賞をいただいた作品です。",
    "award": {
      "rank": "特別賞",
      "rankEn": "SPECIAL AWARD",
      "ring": "Halloween Creation Cup 2026 ✦ SousakuAI ✦ ",
      "org": "Halloween Creation Cup 2026｜SousakuAI",
      "name": "Sousaku特別賞",
      "result": "受賞",
      "card": "Halloween Creation Cup 2026　Sousaku特別賞"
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
    "tools": [
      "Newtake"
    ],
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
    "tools": [
      "Flova AI"
    ],
    "description": "AI動画制作ツール「Flova AI」の新バージョン「Flova 1.5」のPR動画として制作しました。Amazonの商品リンク1つから、エチケットブラシの広告動画を作っています。"
  }
];
