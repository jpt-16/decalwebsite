// Slideshow, scroll-in animations and count-up numbers
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slider = document.querySelector(".slider");
  const slides = [...slider.querySelectorAll(".slide")];
  const dots = slider.querySelector(".dots");
  const pause = slider.querySelector("#pause");
  let at = 0, timer;

  dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Show slide ${i + 1}"></button>`).join("");
  function show(i) {
    at = (i + slides.length) % slides.length;
    slides.forEach((s, n) => { s.classList.toggle("on", n === at); s.inert = n !== at; });
    [...dots.children].forEach((d, n) => d.setAttribute("aria-current", String(n === at)));
  }
  function play() {
    clearInterval(timer);
    if (still || document.body.classList.contains("paused")) return;
    timer = setInterval(() => {
      // wait while someone is pointing at or tabbing through the slideshow
      if (!document.hidden && !slider.matches(":hover, :focus-within")) show(at + 1);
    }, 5000);
  }
  dots.addEventListener("click", (e) => {
    const i = [...dots.children].indexOf(e.target);
    if (i > -1) { show(i); play(); }
  });
  slider.querySelector(".prev").addEventListener("click", () => { show(at - 1); play(); });
  slider.querySelector(".next").addEventListener("click", () => { show(at + 1); play(); });
  pause.addEventListener("click", () => {
    const paused = document.body.classList.toggle("paused");
    pause.setAttribute("aria-pressed", String(paused));
    pause.textContent = paused ? "Play motion" : "Pause motion";
    play();
  });
  pause.hidden = still;
  let startX = null;
  slider.addEventListener("pointerdown", (e) => { startX = e.pointerType === "touch" ? e.clientX : null; });
  slider.addEventListener("pointerup", (e) => {
    if (startX !== null && Math.abs(e.clientX - startX) > 50) { show(at + (e.clientX < startX ? 1 : -1)); play(); }
  });
  show(0);
  play();

  const contact = window.SHOP.phone || window.SHOP.email;
  if (contact) document.querySelector("#ticker-contact").textContent = contact;

  function countUp(el) {
    const [, before, num, after] = el.dataset.count.match(/^(\D*)([\d.]+)(\D*)$/);
    const places = (num.split(".")[1] || "").length, start = performance.now();
    requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / 1400);
      el.textContent = before + (num * (1 - (1 - t) ** 3)).toFixed(places) + after;
      if (t < 1) requestAnimationFrame(step);
    });
  }
  if (still || !("IntersectionObserver" in window)) return;
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
  }), { threshold: 0.15 });
  document.querySelectorAll("[data-reveal]").forEach((el) => { el.classList.add("reveal"); seen.observe(el); });
})();
