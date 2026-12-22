"""works.js の内容から、作品ページ works/<id>.html を作り直すスクリプト。

使い方（koei-portfolio フォルダーで）:
    python _tools/build_work_pages.py

SITE_URL に公開したサイトのURL（例 https://xxxx.github.io/koei-portfolio）を入れると、
SNSでリンクを貼ったときのサムネイル（OGP）が正しく出ます。
"""
import json
import re
from html import escape
from pathlib import Path

SITE_URL = "https://koe-ai414.github.io"  # 公開したサイトのURL（最後の / は不要）

ROOT = Path(__file__).resolve().parent.parent
TYPE_LABEL = {"self": "自主制作", "client": "依頼制作"}
TOOL_LINKS = {
    "Higgsfield": "https://higgsfield.ai/",
    "ElevenLabs": "https://elevenlabs.io/",
    "Pollo AI": "https://pollo.ai/",
    "SousakuAI": "https://sousaku.ai/",
    "Flova AI": "https://flova.ai/",
    "Filmora": "https://filmora.wondershare.jp/",
    "DomoAI": "https://www.domoai.app/",
    "Vidu": "https://www.vidu.com/ja",
    "AZ8": "https://az8.art/ja",
    "Tunee": "https://www.tunee.ai/",
}
SNS = [
    ("TikTok", "https://www.tiktok.com/@neural.films.ai"),
    ("YouTube", "https://www.youtube.com/@koe_ai414"),
    ("X", "https://x.com/koe_ai414"),
]


# 動画の真ん中に出す、丸い再生マーク（再生が始まると消える）
PLAY_MARK = ('<span class="wp-play" aria-hidden="true"><svg viewBox="0 0 14 16">'
             '<path d="M0 0l14 8-14 8z" fill="currentColor"/></svg></span>')


def load_works():
    src = (ROOT / "works.js").read_text(encoding="utf-8")
    body = src[src.index("window.WORKS"):]
    body = body[body.index("=") + 1:].strip().rstrip(";")
    return json.loads(body)


def e(s):
    return escape(str(s or ""), quote=True)


def tools_html(tools):
    items = []
    for t in tools or []:
        url = TOOL_LINKS.get(t)
        if url:
            items.append(f'<li><a href="{e(url)}" target="_blank" rel="noopener noreferrer">{e(t)}</a></li>')
        else:
            items.append(f"<li><span>{e(t)}</span></li>")
    return '<ul class="wp-tools">' + "".join(items) + "</ul>"


def meta_html(*parts):
    return '<ul class="wp-meta">' + "".join(f"<li>{e(p)}</li>" for p in parts if p) + "</ul>"


def player_html(w):
    if w.get("tiktok"):
        vid = e(w["tiktok"])
        return (f'<div class="wp-tiktok"><iframe src="https://www.tiktok.com/player/v1/{vid}?embed_from=webapp_share&amp;music_info=1&amp;description=1&amp;autoplay=1&amp;muted=1" '
                f'allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" '
                f'allowfullscreen loading="lazy" title="{e(w["title"])}"></iframe></div>')
    cls = "wp-player is-portrait" if w.get("orientation") == "portrait" else "wp-player"
    return (f'<div class="{cls}"><video src="../{e(w["video"])}" poster="../{e(w["poster"])}" '
            f'controls playsinline preload="metadata"></video>{PLAY_MARK}</div>')


def pager_link(w, cls, label):
    if not w:
        return '<span class="is-empty"></span>'
    text = f"← {label}" if cls == "prev" else f"{label} →"
    return (f'<a class="{cls}" href="{e(w["id"])}.html" aria-label="{label}：{e(w["title"])}">'
            f'<small>{text}</small><img src="../{e(w["poster"])}" alt="" loading="lazy"></a>')


def page(w, prev_w, next_w):
    title = w["title"]
    desc = w.get("description") or f'{TYPE_LABEL.get(w["type"], "")}の作品「{title}」。Koei / こうえい のポートフォリオ。'
    og_img = (SITE_URL + "/" if SITE_URL else "../") + w["poster"]
    og_url = f'{SITE_URL}/works/{w["id"]}.html' if SITE_URL else ""

    text_parts = []
    syn = w.get("synopsis")
    if syn:
        ja = "".join(f"<p>{e(x)}</p>" for x in syn.get("ja", []))
        en = "".join(f"<p>{e(x)}</p>" for x in syn.get("en", []))
        block = f'<p class="wp-label">STORY</p>\n        <div class="wp-synopsis">{ja}</div>'
        if en:
            block += f'\n        <div class="wp-synopsis-en" lang="en">{en}</div>'
        text_parts.append(block)
    if w.get("description") or w.get("entry"):
        top = ' style="margin-top:34px"' if text_parts else ""
        body = ""
        if w.get("entry"):  # コンテストに応募中など
            body += f'<p class="wp-entry">{e(w["entry"])}</p>'
        if w.get("description"):
            body += f'<p>{e(w["description"])}</p>'
        text_parts.append(f'<p class="wp-label"{top}>ABOUT THIS WORK</p>\n        {body}')
    top = ' style="margin-top:34px"' if text_parts else ""
    text_parts.append(f'<p class="wp-label"{top}>TOOLS</p>\n        {tools_html(w.get("tools"))}')
    if w.get("credits"):  # 映像：Higgsfield（画像モデル…）のような細かいクレジット
        lines = "".join(f"<li>{e(c)}</li>" for c in w["credits"])
        text_parts.append(f'<ul class="wp-credits">{lines}</ul>')

    award = w.get("award")
    award_html = ""
    if award:
        award_html = f'''
      <div class="wp-award" id="award" data-award='{e(json.dumps(award, ensure_ascii=False))}'>
        <p class="wp-award-org">{e(award["org"])}</p>
        <p class="wp-award-name">{e(award["name"])}<b>{e(award.get("result", award["rank"]))}</b></p>
      </div>'''

    extras_html = ""
    for x in w.get("extras", []):
        extras_html += f'''
    <section class="wp-extra reveal">
      <p class="wp-label">{e(x.get("label", "OTHER VERSION"))}</p>
      <h2 class="wp-extra-title">{e(x["title"])}</h2>
      {meta_html("Date " + x["date"] if x.get("date") else "", x.get("duration"))}
      <div class="wp-player"><video src="../{e(x["video"])}" poster="../{e(x["poster"])}" controls playsinline preload="metadata"></video>{PLAY_MARK}</div>
      <p class="wp-label" style="margin-top:26px">TOOLS</p>
      {tools_html(x.get("tools"))}
    </section>'''

    sns_footer = "".join(f'<li><a href="{u}" target="_blank" rel="noopener noreferrer">{n}</a></li>' for n, u in SNS)
    en = f'\n      <p class="wp-en">{e(w["en"])}</p>' if w.get("en") else ""

    return f'''<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Google アナリティクス（手元の確認用では数えない） -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-LEJRC35C74"></script>
  <script>
    window["ga-disable-G-LEJRC35C74"] = /^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname);
    window.dataLayer = window.dataLayer || [];
    function gtag(){{dataLayer.push(arguments);}}
    gtag("js", new Date());
    gtag("config", "G-LEJRC35C74");
  </script>
  <title>{e(title)} — Koei / こうえい</title>
  <meta name="description" content="{e(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{e(title)} — Koei / こうえい">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:image" content="{e(og_img)}">{f'{chr(10)}  <meta property="og:url" content="{e(og_url)}">' if og_url else ""}
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../assets/marmot-cursor.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500&family=Shippori+Mincho:wght@800&family=Zen+Maru+Gothic:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../style.css">
</head>
<body>
  <!-- このページは _tools/build_work_pages.py で works.js から作っています。直接書きかえず works.js を直してください -->

  <header class="site-header">
    <a class="logo" href="../index.html">Koei / こうえい</a>
    <nav class="nav" aria-label="メインメニュー">
      <a href="../index.html">HOME</a>
      <a href="../index.html#works" class="is-current">WORKS</a>
      <a href="../index.html#about-top">ABOUT</a>
      <a href="../index.html#contact">CONTACT</a>
    </nav>
  </header>

  <main class="work-page">
    <a class="back" href="../index.html#works">← Works</a>

    <div class="wp-head">
      <h1 class="wp-title">{e(title)}</h1>{en}
      {meta_html(TYPE_LABEL.get(w["type"], ""), "Date " + w["date"] if w.get("date") else "", w.get("duration"))}
    </div>

    {player_html(w)}

    <div class="wp-body{"" if award else " no-award"}">
      <div class="wp-text reveal">
        {(chr(10) + "        ").join(text_parts)}
      </div>{award_html}
    </div>
{extras_html}

    <div class="wp-share">
      <button class="copy-link" type="button" id="copyLink">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>
        <span>この作品のリンクをコピー</span>
      </button>
    </div>

    <nav class="wp-pager" aria-label="ほかの作品">
      {pager_link(prev_w, "prev", "Prev")}
      {pager_link(next_w, "next", "Next")}
    </nav>
  </main>

  <footer class="site-footer">
    <ul class="footer-sns">{sns_footer}</ul>
    <p>© <span id="year"></span> Koei / こうえい</p>
  </footer>

  <script src="../stamp.js"></script>
  <script src="../work.js"></script>
  <script src="../gesture.js"></script>
  <!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "3d32adfae2484681917f811b51bde96e"}}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
'''


def main():
    works = [w for w in load_works() if w.get("id")]
    out = ROOT / "works"
    out.mkdir(exist_ok=True)
    for i, w in enumerate(works):
        prev_w = works[i - 1] if i > 0 else None
        next_w = works[i + 1] if i < len(works) - 1 else None
        (out / f'{w["id"]}.html').write_text(page(w, prev_w, next_w), encoding="utf-8")
        print("wrote", f'works/{w["id"]}.html')


if __name__ == "__main__":
    main()
