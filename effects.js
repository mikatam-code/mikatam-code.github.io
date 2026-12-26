// Items float in, and the name gathers from beads of light
(async () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cover = document.querySelector(".cover");
  const title = document.querySelector("h1");
  const SCATTER = 40;                                      // size of the mouse's push
  const COLOURS = ["#ff8fd0", "#81c4e3", "#c3a6ff", "#ffffff"];

  // ---------- items animate in, one after another ----------
  document.querySelectorAll(".polaroid, .draggable, .scroll").forEach((item, i) => {
    item.animate(
      [{ opacity: 0, translate: "0 80px", scale: 0.6 }, { opacity: 1, translate: "0 0", scale: 1 }],
      { duration: 900, delay: 200 + i * 150, easing: "cubic-bezier(.3,1.5,.5,1)", fill: "backwards" });
  });

  // ---------- beads ----------
  title.style.color = "transparent";
  title.style.textShadow = "none";
  await document.fonts.ready;

  // draw one glowing bead per colour, then reuse it
  const beads = COLOURS.map(colour => {
    const bead = document.createElement("canvas");
    bead.width = bead.height = 32;
    const b = bead.getContext("2d");
    const glow = b.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, "#fff");
    glow.addColorStop(0.25, colour);
    glow.addColorStop(0.45, colour + "66");
    glow.addColorStop(1, colour + "00");
    b.fillStyle = glow;
    b.fillRect(0, 0, 32, 32);
    return bead;
  });

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  title.after(canvas);
  const ctx = canvas.getContext("2d");
  const mouse = { x: -999, y: -999 };
  let dots = [];

  function build() {
    const w = cover.clientWidth, h = cover.clientHeight, ratio = devicePixelRatio || 1;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // draw the name invisibly, then put a bead wherever there is ink
    const draft = document.createElement("canvas");
    draft.width = w;
    draft.height = h;
    const d = draft.getContext("2d", { willReadFrequently: true });
    const style = getComputedStyle(title);
    const box = title.getBoundingClientRect(), area = cover.getBoundingClientRect();
    d.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    d.letterSpacing = style.letterSpacing;
    d.textBaseline = "middle";
    ["Mika", "Tam"].forEach((word, i) =>
      d.fillText(word, box.left - area.left, box.top - area.top + box.height * (0.25 + 0.5 * i)));

    const pixels = d.getImageData(0, 0, w, h).data;
    const gap = w < 700 ? 4 : 6;
    dots = [];
    for (let y = 0; y < h; y += gap)
      for (let x = 0; x < w; x += gap)
        if (pixels[(y * w + x) * 4 + 3] > 128)
          dots.push({
            tx: x, ty: y, x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0,
            bead: beads[Math.floor(Math.random() * beads.length)],
            phase: Math.random() * 6
          });
  }

  function draw(time) {
    ctx.clearRect(0, 0, cover.clientWidth, cover.clientHeight);
    for (const p of dots) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, dist = Math.hypot(dx, dy);
      if (dist < SCATTER && dist > 0) {
        p.vx += (dx / dist) * 2;
        p.vy += (dy / dist) * 2;
      }
      p.vx = (p.vx + (p.tx - p.x) * 0.015) * 0.86;
      p.vy = (p.vy + (p.ty - p.y) * 0.015) * 0.86;
      p.x += p.vx;
      p.y += p.vy;
      const size = 11 + Math.sin(time / 400 + p.phase) * 2;   // gentle twinkle
      ctx.drawImage(p.bead, p.x - size / 2, p.y - size / 2, size, size);
    }
    requestAnimationFrame(draw);
  }

  build();
  requestAnimationFrame(draw);
  addEventListener("resize", build);
  cover.addEventListener("pointermove", e => {
    const area = cover.getBoundingClientRect();
    mouse.x = e.clientX - area.left;
    mouse.y = e.clientY - area.top;
  });
  cover.addEventListener("pointerleave", () => mouse.x = mouse.y = -999);
})();
