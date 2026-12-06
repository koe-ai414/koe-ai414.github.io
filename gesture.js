/* 立っているマーモットを押すと、バンザイか手ふりをする（Works・作品ページ共通） */
(() => {
  "use strict";
  const base = document.currentScript.src.replace(/[^/]*$/, ""); // サイトのいちばん上のフォルダー
  // 動画から切り出したコマ（横8コマずつ並べた透明WebP）。rest は1コマ目（いつもの立ちポーズ）のマーモットの範囲
  const MOVES = [
    { name: "banzai", src: base + "assets/marmot-banzai.webp", frames: 29, cols: 8, w: 191, h: 291, rest: [7.7, 28.5, 149.5, 260], fps: 12.5 },
    { name: "wave", src: base + "assets/marmot-wave.webp", frames: 41, cols: 8, w: 159, h: 266, rest: [2.9, 3.4, 150.8, 260], fps: 12.5 },
  ];
  // marmot-stand.png（310×520）の中で、マーモットがいる範囲
  const STAND = { w: 310, h: 520, x: 2, y: 0, bh: 517 };
  const ready = MOVES.map((m) => {
    let p = null;
    return () => p || (p = new Promise((res) => { const im = new Image(); im.onload = im.onerror = () => res(); im.src = m.src; }));
  });
  let last = -1;

  function pick() {
    // ランダム。ただし前回と違う動きのほうが出やすいように
    let i = Math.random() < 0.65 && last >= 0 ? 1 - last : Math.floor(Math.random() * MOVES.length);
    last = i;
    return i;
  }

  async function play(img) {
    if (img.dataset.moving) return;
    img.dataset.moving = "1";
    const i = pick();
    const m = MOVES[i];
    await ready[i]();
    const parent = img.parentElement;
    const ir = img.getBoundingClientRect();
    const pr = parent.getBoundingClientRect();
    const s = (ir.height * (STAND.bh / STAND.h)) / m.rest[3];
    const rows = Math.ceil(m.frames / m.cols);
    const box = document.createElement("div");
    box.className = "marmot-gesture";
    box.setAttribute("aria-hidden", "true");
    Object.assign(box.style, {
      width: m.w * s + "px",
      height: m.h * s + "px",
      left: ir.left - pr.left + (STAND.x / STAND.w) * ir.width - m.rest[0] * s + "px",
      top: ir.top - pr.top + (STAND.y / STAND.h) * ir.height - m.rest[1] * s + "px",
      backgroundImage: `url("${m.src}")`,
      backgroundSize: `${m.cols * m.w * s}px ${rows * m.h * s}px`,
    });
    const show = (f) => { box.style.backgroundPosition = `${-(f % m.cols) * m.w * s}px ${-Math.floor(f / m.cols) * m.h * s}px`; };
    show(0);
    parent.appendChild(box);
    img.style.visibility = "hidden";
    const runner = img.closest(".runner");
    const t0 = performance.now();
    const end = () => { box.remove(); img.style.visibility = ""; delete img.dataset.moving; };
    const step = (now) => {
      const f = Math.floor(((now - t0) / 1000) * m.fps);
      // 走り出したら（スクロールしたら）すぐ元に戻す
      if (f >= m.frames || (runner && !runner.classList.contains("is-standing"))) return end();
      show(f);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // 走るマーモットは動画や文章の「裏」にいるので、透明な部分（文章の箱のすき間など）が上にかぶっていると、
  // そのままでは押せない。押した場所の下にマーモットがいて、上にかぶっているものが透明なら、マーモットを押したことにする
  const INTERACTIVE = "a, button, input, textarea, select, video, iframe, summary, [role='button']";
  function covers(el) {
    if (el.matches("img, video, iframe, canvas, picture, svg, input, textarea, select")) return true;
    const cs = getComputedStyle(el);
    if (cs.backgroundImage !== "none") return true;
    const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (!m) return false;
    const a = m[1].split(",")[3];
    return a === undefined || parseFloat(a) > 0.05;
  }
  function standingUnder(x, y) {
    const img = document.querySelector(".runner.is-standing .marmot-stand");
    if (!img) return null;
    const r = img.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
    const stack = document.elementsFromPoint(x, y);
    const k = stack.indexOf(img);
    if (k < 0) return null;
    for (let j = 0; j < k; j++) {
      if (stack[j].contains(img) || stack[j].classList.contains("marmot-gesture")) continue;
      if (stack[j].closest(INTERACTIVE) || covers(stack[j])) return null; // 動画・ボタン・入力欄などが上にある＝見えていない
    }
    return img;
  }

  document.addEventListener("click", (e) => {
    let img = e.target.closest(".runner .marmot-stand, .stamp-marmot");
    if (!img && !e.target.closest(INTERACTIVE)) {
      img = standingUnder(e.clientX, e.clientY);
      // 入力欄の見出し（ご予算など）の上で押したときは、入力欄に移らずマーモットだけ動く
      if (img && e.target.closest("label")) e.preventDefault();
    }
    if (img) play(img);
  });

  // マウスをのせたとき、押せるマーモットの上なら指のカーソルに
  let hoverQueued = false, lastMove = null;
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    lastMove = e;
    if (hoverQueued) return;
    hoverQueued = true;
    requestAnimationFrame(() => {
      hoverQueued = false;
      const ok = !lastMove.target.closest(INTERACTIVE) && !!standingUnder(lastMove.clientX, lastMove.clientY);
      document.documentElement.classList.toggle("marmot-hover", ok);
    });
  }, { passive: true });

  // 最初に押したときに待たないよう、ページが落ち着いてから読み込んでおく
  const warm = () => ready.forEach((r) => r());
  if (document.readyState === "complete") setTimeout(warm, 1500);
  else addEventListener("load", () => setTimeout(warm, 1500));
})();
