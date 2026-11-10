(() => {
  const root = document.querySelector(".carousel");
  if (!root) return;
  const track = root.querySelector(".carousel-track");
  const slides = [...track.children];
  const dots = [...root.querySelectorAll(".dot")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0, timer = null, startX = null;

  const go = (n) => {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, k) => { d.classList.toggle("is-active", k === i); d.setAttribute("aria-current", k === i); });
    slides.forEach((s, k) => s.setAttribute("aria-hidden", k !== i));
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => { if (!reduce && !timer) timer = setInterval(() => go(i + 1), 4500); };

  root.querySelector(".car-prev").onclick = () => go(i - 1);
  root.querySelector(".car-next").onclick = () => go(i + 1);
  dots.forEach((d, k) => d.onclick = () => go(k));
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(i - 1);
    if (e.key === "ArrowRight") go(i + 1);
  });
  root.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  root.addEventListener("pointerup", (e) => {
    if (startX !== null && Math.abs(e.clientX - startX) > 40) go(i + (e.clientX < startX ? 1 : -1));
    startX = null;
  });
  ["mouseenter", "focusin"].forEach((ev) => root.addEventListener(ev, stop));
  ["mouseleave", "focusout"].forEach((ev) => root.addEventListener(ev, play));
  go(0); play();
})();
