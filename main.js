/* ===== Koei / こうえい portfolio ===== */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TYPE_LABEL = { self: "自主制作", client: "依頼制作" };

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Works の一覧 ---------------- */
  const grid = $("#worksGrid");
  const works = Array.isArray(window.WORKS) ? window.WORKS : [];
  const PLACEHOLDER_BG = [
    "linear-gradient(135deg,#F2E5D2,#E6C29C)",
    "linear-gradient(135deg,#EBD3B8,#C9946A)",
    "linear-gradient(135deg,#F5E9D8,#DDB48B)",
    "linear-gradient(135deg,#E9D9C4,#B98760)",
  ];
  const playIcon = '<svg viewBox="0 0 14 16" aria-hidden="true"><path d="M0 0l14 8-14 8z" fill="currentColor"/></svg>';

  function mediaHTML(w, i) {
    if (w.preview) {
      return `<video muted loop playsinline preload="none" ${w.poster ? `poster="${w.poster}"` : ""} src="${w.preview}"></video>`;
    }
    if (w.poster && w.orientation === "portrait") {
      // 縦型：ぼかした背景の上に、縦長のサムネイルを置く
      return `<div class="work-portrait" style="--poster:url('${w.poster}')"><img src="${w.poster}" alt="" loading="lazy"></div>`;
    }
    if (w.poster) return `<img src="${w.poster}" alt="" loading="lazy">`;
    if (w.youtube) return `<img src="https://i.ytimg.com/vi/${encodeURIComponent(w.youtube)}/hqdefault.jpg" alt="" loading="lazy">`;
    return `<div class="work-placeholder" style="background:${PLACEHOLDER_BG[i % PLACEHOLDER_BG.length]}">${String(i + 1).padStart(2, "0")}</div>`;
  }

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  grid.innerHTML = works.map((w, i) => {
    // 押して作品ページへ飛ぶのは、動画の枠（サムネイル）だけ。タイトルや日付の部分は押しても飛ばない
    const media = `<div class="work-media">${mediaHTML(w, i)}<span class="work-play">${playIcon}</span></div>`;
    const info = `
        <div class="work-meta">
          <h3 class="work-title">${esc(w.title)}</h3>
          <span class="work-type">${TYPE_LABEL[w.type] || ""}${w.date ? " · " + esc(w.date) : (w.year ? " · " + esc(w.year) : "")}</span>
        </div>${w.award ? `
        <p class="work-award"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="8" r="3" fill="currentColor"/></svg><span>${[].concat(w.award.card || `${w.award.name} ${w.award.result || w.award.rank}`).map(esc).join("<br>")}</span></p>` : ""}`;
    const page = w.page || (w.id ? `works/${w.id}.html` : "");
    const card = page
      ? `<a class="work-card" href="${esc(page)}" aria-label="${esc(w.title)} の作品ページへ">${media}</a>`
      : `<button class="work-card" type="button" data-index="${i}" aria-label="${esc(w.title)} を見る">${media}</button>`;
    const award = w.award && window.Stamp ? window.Stamp.badge(w.award, "assets/marmot-stand.png", "award-badge", { crisp: true }) : "";
    return `
    <li class="work reveal${w.award ? " has-award" : ""}" data-type="${esc(w.type)}" style="transition-delay:${(i % 3) * 90}ms">
      ${card}${info}${award}
    </li>`;
  }).join("");

  // 見えているプレビュー動画だけ再生
  const videoIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    });
  }, { threshold: 0.35 });
  $$(".work-media video").forEach((v) => videoIO.observe(v));

  /* ---------------- タブ ---------------- */
  const tabs = $$(".tab");
  const tabLine = $(".tab-line");
  function moveTabLine() {
    const t = $(".tab.is-active");
    if (!t) return;
    tabLine.style.width = t.offsetWidth + "px";
    tabLine.style.transform = `translateX(${t.offsetLeft}px)`;
  }
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
    moveTabLine();
    const f = t.dataset.filter;
    $$(".work").forEach((li) => {
      const show = f === "all" || li.dataset.type === f;
      li.classList.toggle("is-hidden", !show);
      if (show) { li.classList.remove("is-in"); requestAnimationFrame(() => requestAnimationFrame(() => li.classList.add("is-in"))); }
    });
  }));
  addEventListener("resize", moveTabLine);
  document.fonts && document.fonts.ready.then(moveTabLine);
  moveTabLine();

  /* ---------------- ふわっと表示 ---------------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function startReveal() { $$(".reveal").forEach((el) => revealIO.observe(el)); }

  /* ---------------- 拡大プレビュー ---------------- */
  const modal = $("#modal");
  const modalMedia = $("#modalMedia");
  const modalLink = $("#modalLink");
  grid.addEventListener("click", (e) => {
    const card = e.target.closest("button.work-card");
    if (!card) return;
    const i = +card.dataset.index;
    const w = works[i];
    if (w.youtube) {
      modalMedia.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.youtube)}?autoplay=1&rel=0" title="${esc(w.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else if (w.preview) {
      modalMedia.innerHTML = `<video src="${w.preview}" ${w.poster ? `poster="${w.poster}"` : ""} controls autoplay muted loop playsinline></video>`;
    } else if (w.poster) {
      modalMedia.innerHTML = `<img src="${w.poster}" alt="" style="width:100%;height:100%;object-fit:contain">`;
    } else {
      modalMedia.innerHTML = `<div class="work-placeholder">プレビュー準備中</div>`;
    }
    $("#modalType").textContent = [TYPE_LABEL[w.type], w.year].filter(Boolean).join(" · ");
    $("#modalTitle").textContent = w.title;
    if (w.link) { modalLink.href = w.link; modalLink.textContent = (w.linkLabel || "本編を見る") + " ↗"; modalLink.hidden = false; }
    else { modalLink.hidden = true; }
    modal.showModal();
  });
  $(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => { modalMedia.innerHTML = ""; });

  /* ---------------- フォーム ---------------- */
  const form = $("#contactForm");
  const statusEl = $("#formStatus");
  const setStatus = (msg, kind) => { statusEl.textContent = msg; statusEl.className = "form-status" + (kind ? " is-" + kind : ""); };

  function validate() {
    let ok = true;
    const need = [
      ["name", (v) => v.trim() !== ""],
      ["email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
      ["budget", (v) => v.trim() !== ""],
      ["message", (v) => v.trim() !== ""],
    ];
    need.forEach(([n, test]) => {
      const el = form.elements[n];
      const bad = !test(el.value);
      el.closest(".field").classList.toggle("is-error", bad);
      if (bad) ok = false;
    });
    const pub = form.querySelector('input[name="publish"]:checked');
    form.querySelector('input[name="publish"]').closest(".field").classList.toggle("is-error", !pub);
    if (!pub) ok = false;
    return ok;
  }
  form.addEventListener("input", (e) => { const f = e.target.closest(".field"); if (f) f.classList.remove("is-error"); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) { setStatus("必須の項目を入力してください。", "ng"); return; }
    if (form.elements.botcheck.checked) { setStatus("送信しました。ありがとうございます！", "ok"); form.reset(); return; }
    const key = form.elements.access_key.value;
    if (!key || key === "YOUR_ACCESS_KEY_HERE") {
      setStatus("フォームは準備中です（送信先の設定がまだ終わっていません）。", "ng");
      return;
    }
    const btn = form.querySelector(".submit");
    btn.disabled = true; setStatus("送信しています…");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) { setStatus("送信しました。ありがとうございます！", "ok"); form.reset(); }
      else { setStatus("送信できませんでした。時間をおいてもう一度お試しください。", "ng"); }
    } catch {
      setStatus("送信できませんでした。通信状態をご確認ください。", "ng");
    } finally { btn.disabled = false; }
  });

  /* ---------------- 今いるセクションをメニューで示す ---------------- */
  const navLinks = $$(".nav a");
  const navSections = ["works", "about", "contact"].map((id) => document.getElementById(id));
  let navTicking = false;
  function updateNav() {
    navTicking = false;
    const line = innerHeight * 0.45;
    let cur = navSections[0];
    navSections.forEach((s) => { if (s.getBoundingClientRect().top <= line) cur = s; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = navSections[navSections.length - 1];
    navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href").startsWith("#" + cur.id)));
  }
  addEventListener("scroll", () => { if (!navTicking) { navTicking = true; requestAnimationFrame(updateNav); } }, { passive: true });
  updateNav();

  /* =========================================================
     ジグザグの道を走るマーモット
     ・道（点線）とマーモットは z-index 4〜5、動画カードは 12
       → マーモットは動画の裏側をくぐる
     ・下スクロール：進む方向を向いて走る
     ・上スクロール：向きを反転して戻る
     ・ページの一番上／スクロール停止／送信ボタンの下 → 正面立ち
     ========================================================= */
  const trail = $("#trail");
  const svg = $(".trail-svg");
  const path = $(".trail-path");
  const runner = $(".runner");
  const runEl = $(".marmot-run", runner);
  const standSpot = $("#standSpot");

  let pathLen = 0;
  let curLen = 0;          // 今いる位置（道の長さ）
  let lastScrollAt = 0;
  let lastDir = 1;
  let ready = false;

  // ふわっと表示の移動（transform）に影響されない位置
  const docPos = (el) => {
    let x = 0, y = 0;
    for (let n = el; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y };
  };
  const docTop = (el) => docPos(el).y;
  const docLeft = (el) => docPos(el).x;

  function buildPath() {
    const W = document.documentElement.clientWidth;
    const H = trail.offsetHeight;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const rw = runner.offsetWidth;
    const m = Math.round(rw * 0.55 + 10);       // 画面のはしからの余白
    const xL = m, xR = W - m;
    const run = Math.max(1, xR - xL);

    // スタート：Works の見出しとタブのあいだ（せまい時は右はし）
    const head = $(".section-head");
    const title = $(".section-title", head);
    const tabsEl = $(".tabs", head);
    const tRect = title.getBoundingClientRect();
    const bRect = tabsEl.getBoundingClientRect();
    const wrapped = bRect.top > tRect.bottom - 10;
    // スマホ（タブが下の段に回る）では、「Works」の文字の右どなりに立つ
    const startX = wrapped ? xR : Math.min(xR, Math.max(xL, (tRect.right + bRect.left) / 2));
    const startY = wrapped ? docTop(title) + title.offsetHeight - 2 : docTop(head) + head.offsetHeight;

    // ゴール：送信ボタンの下
    const endX = docLeft(standSpot) + standSpot.offsetWidth / 2;
    const endY = docTop(standSpot) + standSpot.offsetHeight * 0.86;

    // 傾き（スマホは急になりすぎないように）
    const vh = innerHeight;
    const rise = Math.min(Math.max(run * 0.5, 230), vh * 0.85);
    const slope = rise / run;
    const totalY = endY - startY;

    // 左右に何回ふるか
    const firstDx = startX - xL;
    let n = Math.round((totalY / slope - firstDx) / run);
    n = Math.max(1, n);
    const xs = [startX];
    let side = 0; // 0 = 左, 1 = 右
    for (let i = 0; i < n; i++) { xs.push(side === 0 ? xL : xR); side ^= 1; }
    xs.push(endX);

    let D = 0;
    for (let i = 1; i < xs.length; i++) D += Math.abs(xs[i] - xs[i - 1]);
    let acc = 0;
    const pts = xs.map((x, i) => {
      if (i > 0) acc += Math.abs(x - xs[i - 1]);
      return { x, y: startY + totalY * (D ? acc / D : i / (xs.length - 1)) };
    });

    // 角を少し丸めたジグザグ
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = pts[i - 1], b = pts[i + 1];
      const la = Math.hypot(p.x - a.x, p.y - a.y), lb = Math.hypot(b.x - p.x, b.y - p.y);
      const r = Math.min(70, la / 3, lb / 3);
      const p1 = { x: p.x - (p.x - a.x) / la * r, y: p.y - (p.y - a.y) / la * r };
      const p2 = { x: p.x + (b.x - p.x) / lb * r, y: p.y + (b.y - p.y) / lb * r };
      d += ` L${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q${p.x.toFixed(1)} ${p.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    path.setAttribute("d", d);
    pathLen = path.getTotalLength();
    curLen = Math.min(curLen, pathLen);
    if (!ready) { curLen = targetLen(); ready = true; }
    place(true);
  }

  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  }
  const targetLen = () => progress() * pathLen;

  function place(standing) {
    if (!pathLen) return;
    const pt = path.getPointAtLength(curLen);
    const w = runner.offsetWidth, h = runner.offsetHeight;
    runner.style.transform = `translate3d(${(pt.x - w / 2).toFixed(1)}px, ${(pt.y - h + 6).toFixed(1)}px, 0)`;

    if (!standing) {
      // 進む方向（道の向き × スクロールの向き）
      const a = path.getPointAtLength(Math.max(0, curLen - 2));
      const b = path.getPointAtLength(Math.min(pathLen, curLen + 2));
      const tx = (b.x - a.x) * lastDir, ty = (b.y - a.y) * lastDir;
      const face = tx >= 0 ? 1 : -1;
      let tilt = Math.atan2(ty, Math.abs(tx) || 0.001) * 180 / Math.PI;
      tilt = Math.max(-26, Math.min(26, tilt)) * face;
      runEl.style.setProperty("--face", face);
      runEl.style.setProperty("--tilt", tilt.toFixed(1) + "deg");
    }
  }

  function setStanding(on) {
    runner.classList.toggle("is-standing", on);
    runner.classList.toggle("is-running", !on);
  }

  addEventListener("scroll", () => { lastScrollAt = performance.now(); }, { passive: true });

  let lastTick = 0;
  function tick(now) {
    const dt = lastTick ? Math.min(500, now - lastTick) : 16; lastTick = now;
    if (pathLen) {
      const target = targetLen();
      const diff = target - curLen;
      if (Math.abs(diff) > 0.5) {
        lastDir = diff > 0 ? 1 : -1;
        curLen += reduceMotion ? diff : diff * (1 - Math.exp(-dt / 95));
      } else {
        curLen = target;
      }
      const p = progress();
      const idle = now - lastScrollAt > 250 && Math.abs(diff) < 3;
      const atTop = scrollY < 4;
      const atEnd = p > 0.995 && Math.abs(diff) < 3;
      const standing = reduceMotion || atTop || atEnd || idle;
      setStanding(standing);
      place(standing);
    }
    requestAnimationFrame(tick);
  }

  let rebuildTimer = 0;
  const scheduleBuild = () => { clearTimeout(rebuildTimer); rebuildTimer = setTimeout(buildPath, 120); };
  new ResizeObserver(scheduleBuild).observe(document.body);
  addEventListener("resize", scheduleBuild);
  document.fonts && document.fonts.ready.then(scheduleBuild);

  /* ---------------- オープニング ローディング ---------------- */
  const loader = $("#loader");
  const fill = $(".loader-fill");
  const pctEl = $(".loader-pct span");
  const lm = $(".loader-marmot");
  // ローディングは、サイトを開いた最初の1回だけ（同じタブで2回目以降は出さない）
  const SEEN_KEY = "koei-opening-seen";
  const skipLoader = document.documentElement.classList.contains("no-loader");
  // 開くたびに Works（いちばん上）から始める（#about などの指定があるときはそこへ）
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);

  // 作品ページから「ABOUT」などで来たとき、その場所へ移動（作品一覧を作ったあとで）
  function jumpToHash() {
    if (!location.hash) return;
    let t = null;
    try { t = document.querySelector(location.hash); } catch { t = null; }
    if (t) t.scrollIntoView({ behavior: "instant", block: "start" });
  }

  function startPage() {
    startReveal();
    if (window.Stamp) window.Stamp.observe(grid);
    buildPath();
    requestAnimationFrame(tick);
  }

  if (skipLoader) {
    loader.remove();
    startPage();
    requestAnimationFrame(jumpToHash);
    if (document.fonts) document.fonts.ready.then(jumpToHash);
    return;
  }
  document.body.classList.add("is-loading");
  // 一度ローディングを見たら（途中でほかのページへ行っても）、次からは出さない
  try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* 保存できなくても動く */ }

  const srcs = ["assets/marmot-run-10frames.png", "assets/marmot-stand.png", "assets/marmot-about.jpg"];
  let loaded = 0;
  srcs.forEach((s) => { const im = new Image(); im.onload = im.onerror = () => loaded++; im.src = s; });

  const t0 = performance.now();
  const MIN = reduceMotion ? 300 : 2300;
  const MAX = 7000;
  let shown = 0;
  let finished = false;
  let lastT = t0;

  function loaderTick(now) {
    const dt = Math.min(500, now - lastT); lastT = now;
    const el = now - t0;
    const timeP = Math.min(1, el / MIN);
    const loadP = loaded / srcs.length;
    let target = Math.min(timeP, 0.3 + 0.7 * loadP);
    if (el > MAX) target = 1;
    shown += (target - shown) * (1 - Math.exp(-dt / 130)); // 画面のなめらかさに左右されない
    if (target >= 1 && shown > 0.995) shown = 1;
    const pct = Math.round(shown * 100);
    fill.style.width = pct + "%";
    lm.style.left = (shown * 100) + "%";
    pctEl.textContent = pct;
    if (shown >= 1 && !finished) { finished = true; finishLoading(); return; }
    requestAnimationFrame(loaderTick);
  }

  function finishLoading() {
    lm.classList.remove("is-running");
    lm.classList.add("is-standing");
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      jumpToHash();
      startPage();
    }, reduceMotion ? 0 : 650);
  }

  requestAnimationFrame(loaderTick);
})();
