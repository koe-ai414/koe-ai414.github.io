/* 受賞のハンコ（Works の一覧と作品ページで共通） */
(() => {
  "use strict";
  let uid = 0;

  // ハンコのインク。crisp（一覧の小さいハンコ）は、かすれを入れず、くっきりベタッと押した見た目
  function inkFilter(n, crisp) {
    if (crisp) {
      return `<filter id="ink-${n}" x="-8%" y="-8%" width="116%" height="116%">
      <feMorphology operator="dilate" radius="0.35" in="SourceGraphic" result="fat"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="${n + 4}" result="grain"/>
      <feDisplacementMap in="fat" in2="grain" scale="0.8" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;
    }
    // 作品ページの大きいハンコ：文字の太さはそのまま、白い欠け（かすれ）は入れない。ふちだけ少しインクっぽく
    return `<filter id="ink-${n}" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${n + 4}" result="grain"/>
      <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.1" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;
  }

  // award = { rank: "3位" / "特別賞", rankEn: "3RD PLACE", ring: "ふちを一周する文字", org, name, result }
  function svg(award, opts = {}) {
    const n = ++uid;
    const crisp = !!opts.crisp;
    // 下の英語（SPECIAL AWARD など）が長いときは、内側の丸にかからないよう小さく詰める
    const enLong = String(award.rankEn || "").length > 10;
    const rank = String(award.rank);
    const ring = award.ring || `${award.name} ✦ ${award.org} ✦ `;
    // 「3位」は数字を大きく、「特別賞」などは字数に合わせて小さく
    const rankSvg = /^\d+位$/.test(rank)
      ? `${rank.replace(/位$/, "")}<tspan font-size="36" dx="2">位</tspan>`
      : rank;
    const rankSize = /^\d+位$/.test(rank) ? 62 : (rank.length <= 2 ? 52 : 38);
    const rankY = /^\d+位$/.test(rank) ? 121 : (rank.length <= 2 ? 118 : 114);
    return `
<svg class="stamp-svg" viewBox="0 0 200 200" role="img" aria-label="${award.org} ${award.name} ${rank}">
  <defs>
    ${inkFilter(n, crisp)}
    <path id="ring-${n}" d="M18,100 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/>
  </defs>
  <g filter="url(#ink-${n})" fill="currentColor" stroke="currentColor">
    <circle cx="100" cy="100" r="95" fill="none" stroke-width="${crisp ? 6.5 : 5.5}"/>
    <circle cx="100" cy="100" r="69" fill="none" stroke-width="${crisp ? 2.6 : 1.8}"/>
    <text class="stamp-ring" font-size="12.5" stroke="none"><textPath href="#ring-${n}" textLength="508" lengthAdjust="spacing">${ring}</textPath></text>
    <text class="stamp-small" x="100" y="70" text-anchor="middle" font-size="9.5" letter-spacing="3.5" stroke="none">AWARD</text>
    <text class="stamp-rank" x="100" y="${rankY}" text-anchor="middle" font-size="${rankSize}" stroke="none">${rankSvg}</text>
    <text class="stamp-small" x="100" y="${enLong ? 141 : 143}" text-anchor="middle" font-size="${enLong ? 8 : 9.5}" letter-spacing="${enLong ? 1.2 : 3}" stroke="none">${award.rankEn || ""}</text>
  </g>
</svg>`;
  }

  // 受賞バッジ（ハンコ＋マーモット）。marmotSrc はページの場所に合わせて渡す
  function badge(award, marmotSrc, extraClass = "", opts = {}) {
    return `<div class="stamp-wrap ${extraClass}">
      <img class="stamp-marmot" src="${marmotSrc}" alt="" aria-hidden="true">
      <div class="stamp">${svg(award, opts)}</div>
    </div>`;
  }

  // 画面に入ったら「ポン」と押す
  function observe(root = document) {
    const els = root.querySelectorAll(".stamp-wrap:not(.is-stamped)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-stamped")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        setTimeout(() => el.classList.add("is-stamped"), +(el.dataset.delay || 350));
        io.unobserve(el);
      });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  window.Stamp = { svg, badge, observe };
})();
