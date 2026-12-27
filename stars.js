// Little neon stars that trail the mouse
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const COLOURS = ["#ffffff", "#ffffff", "#ffe27a", "#8fd8ff", "#c3a6ff"];
  const GAP = 22;                       // smaller = more stars
  const pick = list => list[Math.floor(Math.random() * list.length)];

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999";
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");

  function resize() {
    const ratio = devicePixelRatio || 1;
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  addEventListener("resize", resize);
  resize();

  let stars = [], last = null, running = false;

  addEventListener("pointermove", e => {
    if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < GAP) return;
    last = { x: e.clientX, y: e.clientY };
    stars.push({
      x: e.clientX + (Math.random() - 0.5) * 20,
      y: e.clientY + (Math.random() - 0.5) * 20,
      size: 4 + Math.random() * 6,
      points: pick([4, 4, 5, 6]),       // sparkles, classic stars, six points
      filled: Math.random() < 0.55,
      colour: pick(COLOURS),
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.08,
      drift: 0.2 + Math.random() * 0.5,
      life: 1
    });
    if (!running) { running = true; draw(); }
  });

  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    stars = stars.filter(s => (s.life -= 0.018) > 0);
    for (const s of stars) {
      s.y += s.drift;                   // float down
      s.angle += s.spin;
      const outer = s.size * (0.4 + 0.6 * s.life);
      const inner = outer * (s.points === 4 ? 0.3 : 0.48);
      ctx.beginPath();
      for (let i = 0; i < s.points * 2; i++) {
        const r = i % 2 ? inner : outer, a = s.angle + (i * Math.PI) / s.points;
        ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.globalAlpha = s.life;
      ctx.shadowColor = ctx.strokeStyle = ctx.fillStyle = s.colour;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.3;
      if (s.filled) ctx.fill(); else ctx.stroke();
    }
    if (stars.length) requestAnimationFrame(draw);
    else running = false;
  }
})();
