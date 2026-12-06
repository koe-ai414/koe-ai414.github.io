/* 作品ページの動き：ハンコ・ふわっと表示・リンクコピー */
(() => {
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();

  // 受賞のハンコ（マーモットつき）
  const award = document.getElementById("award");
  if (award && window.Stamp) {
    try {
      const data = JSON.parse(award.dataset.award);
      award.insertAdjacentHTML("afterbegin", Stamp.badge(data, "../assets/marmot-stand.png"));
      Stamp.observe(document);
    } catch (err) { /* データが読めないときはハンコなし */ }
  }

  // 動画の真ん中の丸い再生マーク：再生中は消して、最初と最後に出す。押すと再生
  document.querySelectorAll(".wp-player").forEach((box) => {
    const v = box.querySelector("video");
    const mark = box.querySelector(".wp-play");
    if (!v || !mark) return;
    const show = () => box.classList.remove("is-playing");
    const hide = () => box.classList.add("is-playing");
    v.addEventListener("play", hide);
    v.addEventListener("ended", show);
    v.addEventListener("pause", () => { if (v.currentTime < 0.05) show(); });
    mark.addEventListener("click", () => { v.play().catch(() => {}); });
  });

  // ふわっと表示
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // この作品のリンクをコピー
  const btn = document.getElementById("copyLink");
  if (btn) {
    const label = btn.querySelector("span");
    const original = label.textContent;
    btn.addEventListener("click", async () => {
      const url = location.href.split("#")[0];
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; }
      catch {
        const ta = document.createElement("textarea");
        ta.value = url; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch { ok = false; }
        ta.remove();
      }
      label.textContent = ok ? "コピーしました！" : "コピーできませんでした";
      btn.classList.toggle("is-copied", ok);
      setTimeout(() => { label.textContent = original; btn.classList.remove("is-copied"); }, 2000);
    });
  }
})();
