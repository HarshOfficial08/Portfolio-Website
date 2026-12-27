// A replaceable, decorative field of curves. No animation loop at rest.
(() => {
  const slot = document.querySelector("[data-hero-art]");
  if (!slot) return;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  slot.replaceChildren(canvas);
  const motion = matchMedia(
    "(prefers-reduced-motion: no-preference) and (hover: hover)",
  );
  const hero = slot.parentElement;
  let offset = 0,
    target = 0,
    frame = 0;
  function draw() {
    const w = canvas.width,
      h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const dark = document.documentElement.dataset.mode === "dark";
    const gradient = ctx.createLinearGradient(0, 0, w, 0);
    const blue = dark ? "#75b6ff" : "#255bce",
      green = dark ? "#6aeada" : "#00867d";
    gradient.addColorStop(0, blue);
    gradient.addColorStop(0.35, green);
    gradient.addColorStop(0.7, blue);
    gradient.addColorStop(1, green);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = Math.min(devicePixelRatio, 2) * 0.95;
    for (let j = 0; j < 32; j++) {
      const t = j / 31;
      ctx.globalAlpha =
        (dark ? 0.53 : 0.44) * (0.4 + 0.6 * Math.sin(Math.PI * t));
      ctx.beginPath();
      ctx.moveTo(0, h * (0.5 + 0.42 * t));
      ctx.bezierCurveTo(
        w * 0.18,
        h * (-0.83 + t * 1.8 + offset),
        w * 0.23,
        h * (1.49 - t * 0.65),
        w * 0.46,
        h * (0.72 - 0.13 * t),
      );
      ctx.bezierCurveTo(
        w * 0.69,
        h * (-0.05 + t * 0.39),
        w * 0.76,
        h * (1.07 - t * 1.46 - offset),
        w,
        h * (0.25 + t * 0.63),
      );
      ctx.stroke();
    }
  }
  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(slot.clientWidth * dpr);
    canvas.height = Math.round(slot.clientHeight * dpr);
    draw();
  }).observe(slot);
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode"],
  });
  function animate() {
    frame = 0;
    offset += (target - offset) * 0.17;
    draw();
    if (Math.abs(offset - target) > 0.001)
      frame = requestAnimationFrame(animate);
  }
  function shift(value) {
    if (!motion.matches) return;
    target = value;
    if (!frame) frame = requestAnimationFrame(animate);
  }
  hero.addEventListener("pointermove", (e) =>
    shift((e.clientX / innerWidth - 0.5) * 0.55),
  );
  hero.addEventListener("pointerleave", () => shift(0));
  motion.addEventListener("change", () => {
    cancelAnimationFrame(frame);
    frame = offset = target = 0;
    draw();
  });
})();
