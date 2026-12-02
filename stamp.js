/* 受賞のハンコ（Works の一覧と作品ページで共通） */
(() => {
  "use strict";
  let uid = 0;

  // award = { rank: "3位" / "特別賞", rankEn: "3RD PLACE", ring: "ふちを一周する文字", org, name, result }
  function svg(award) {
    const n = ++uid;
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
    <filter id="ink-${n}" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${n + 4}" result="grain"/>
      <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="${n + 11}" result="blot"/>
      <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4 3.5" result="holes"/>
      <feComposite in="rough" in2="holes" operator="in"/>
    </filter>
    <path id="ring-${n}" d="M18,100 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/>
  </defs>
  <g filter="url(#ink-${n})" fill="currentColor" stroke="currentColor">
    <circle cx="100" cy="100" r="95" fill="none" stroke-width="5.5"/>
    <circle cx="100" cy="100" r="69" fill="none" stroke-width="1.8"/>
    <text class="stamp-ring" font-size="12.5" stroke="none"><textPath href="#ring-${n}" textLength="508" lengthAdjust="spacing">${ring}</textPath></text>
    <text class="stamp-small" x="100" y="70" text-anchor="middle" font-size="9.5" letter-spacing="3.5" stroke="none">AWARD</text>
    <text class="stamp-rank" x="100" y="${rankY}" text-anchor="middle" font-size="${rankSize}" stroke="none">${rankSvg}</text>
    <text class="stamp-small" x="100" y="143" text-anchor="middle" font-size="9.5" letter-spacing="3" stroke="none">${award.rankEn || ""}</text>
  </g>
</svg>`;
  }

  // 受賞バッジ（ハンコ＋マーモット）。marmotSrc はページの場所に合わせて渡す
  function badge(award, marmotSrc, extraClass = "") {
    return `<div class="stamp-wrap ${extraClass}">
      <img class="stamp-marmot" src="${marmotSrc}" alt="" aria-hidden="true">
      <div class="stamp">${svg(award)}</div>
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
