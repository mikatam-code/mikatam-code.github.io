// Second page: intro text, swirling painting, and the scroll transition
(() => {
  const cover = document.querySelector(".cover");

  document.head.insertAdjacentHTML("beforeend", `<style>
    .cover { position: sticky; top: 0; z-index: 0; }
    #about {
      position: relative; z-index: 1; min-height: 100svh;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
      gap: 5vw; padding: 60px 6vw;
    }
    #about .words { flex: 1 1 340px; max-width: 620px; line-height: 1.7; font-size: 1.05rem; }
    #about h2 {
      font-size: clamp(3rem, 7vw, 6rem); line-height: 1.1; margin-bottom: 24px;
      text-shadow: 0 0 8px #8fd8ff, 0 0 30px #c3a6ff;
    }
    #about p { margin-bottom: 16px; }
    #painting {
      flex: 1 1 300px; max-width: 520px; width: 100%; border-radius: 12px;
      box-shadow: 0 0 12px #8fd8ff, 0 0 40px #8fd8ff88;
    }
    #about > * { opacity: 0; translate: 0 60px; transition: opacity .8s, translate .8s; }
    #about.show > * { opacity: 1; translate: 0 0; }
  </style>`);

  cover.insertAdjacentHTML("afterend", `
    <section id="about">
      <div class="words">
        <h2>Hi, I’m Mika!</h2>
        <p>I am a first-year Computer Science student at the University of Toronto St. George campus. I'm interested in all things technology, particularly artificial intelligence, human-computer interaction, and game development. I love coding, exploring new ideas, and figuring out how things work.</p>
        <p>I am especially passionate about understanding how technology can be used for us and not against us. As AI continues to evolve, I'm fascinated not only by what we can create with it, but also by how we can design technology that empowers people, supports human connection, and makes a meaningful difference in the world.</p>
        <p>Outside of my coursework, I absolutely love reading, watching films/drama series, eating good food, and travelling!!</p>
      </div>
      <canvas id="painting" role="img" aria-label="The Starry Night by Vincent van Gogh"></canvas>
    </section>`);

  const about = document.querySelector("#about");

  // ---------- page 1 fades away as you scroll, and returns when you scroll up ----------
  function onScroll() {
    const p = Math.min(scrollY / innerHeight, 1);
    cover.style.opacity = Math.max(1 - p * 1.6, 0);
    cover.style.filter = p ? `blur(${p * 12}px)` : "";
    cover.style.translate = `0 ${-p * 80}px`;
    cover.style.pointerEvents = p > 0.5 ? "none" : "";
    about.classList.toggle("show", p > 0.45);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- on hover, the whole painting flows ----------
  const canvas = document.querySelector("#painting");
  const ctx = canvas.getContext("2d");
  const art = new Image();
  const TILE = 6;            // smaller = smoother but slower
  const FLOW = 20;           // how far the paint moves
  const SECONDS = 2.4;       // length of one flow cycle

  // [across, down, size, direction]  from 0 (left/top) to 1 (right/bottom)
  const SWIRLS = [[0.50, 0.33, 0.20, 1], [0.68, 0.47, 0.11, -1]];
  // the moon and stars: [across, down, size]
  const STARS = [[0.89, 0.19, 0.10], [0.36, 0.53, 0.08], [0.12, 0.07, 0.05], [0.24, 0.06, 0.03],
    [0.35, 0.06, 0.04], [0.42, 0.09, 0.03], [0.25, 0.19, 0.05], [0.61, 0.11, 0.06],
    [0.70, 0.24, 0.05], [0.33, 0.34, 0.03], [0.06, 0.46, 0.03], [0.14, 0.48, 0.04]];

  const still = document.createElement("canvas");            // the painting, not moving
  let tiles = [], over = false, running = false, strength = 0;

  // which way the paint moves at one spot
  function flow(x, y, w, h) {
    const across = x / w, down = y / h;
    let vx = Math.sin(down * 18 + across * 5) * 0.2 + 0.6;   // wavy wind across the sky
    let vy = Math.cos(across * 14) * 0.35;

    const spin = (sx, sy, size, direction) => {
      const dx = x - sx * w, dy = y - sy * h, dist = Math.hypot(dx, dy) || 1;
      const reach = size * w, pull = Math.max(0, 1 - dist / (reach * 1.4));
      const mix = Math.min(1, pull * 2.5);
      vx += (-dy / dist * direction - vx) * mix;
      vy += (dx / dist * direction - vy) * mix;
    };
    SWIRLS.forEach(([sx, sy, size, direction]) => spin(sx, sy, size, direction));
    STARS.forEach(([sx, sy, size]) => spin(sx, sy, size, 1));

    if (down > 0.68) { vx *= 0.2; vy *= 0.2; }               // village and hills only ripple
    const tree = Math.abs(across - 0.23) < 0.02 + Math.max(0, down - 0.1) * 0.2 && down > 0.08;
    if (tree) { vx = Math.sin(down * 25) * 0.3; vy = -0.6; }  // cypress rises like a flame
    return [vx, vy];
  }

  art.onload = () => {
    const w = canvas.width = still.width = 780;
    const h = canvas.height = still.height = Math.round(780 * art.height / art.width);
    still.getContext("2d").drawImage(art, 0, 0, w, h);
    ctx.drawImage(still, 0, 0);

    tiles = [];
    for (let y = 0; y < h; y += TILE)
      for (let x = 0; x < w; x += TILE) {
        const [vx, vy] = flow(x + TILE / 2, y + TILE / 2, w, h);
        tiles.push({ x, y, vx, vy });
      }
  };
  art.src = "starry.jpg";

  // copy each tile from slightly "upstream", so the paint appears to travel
  function layer(phase, alpha) {
    const move = (phase - 0.5) * FLOW * strength, size = TILE + 1;
    const maxX = still.width - size, maxY = still.height - size;
    ctx.globalAlpha = alpha;
    for (const t of tiles) {
      const sx = Math.min(maxX, Math.max(0, t.x - t.vx * move));
      const sy = Math.min(maxY, Math.max(0, t.y - t.vy * move));
      ctx.drawImage(still, sx, sy, size, size, t.x, t.y, size, size);
    }
  }

  function animate(time) {
    strength += ((over ? 1 : 0) - strength) * 0.05;          // ease in and out
    const phase = (time / 1000 / SECONDS) % 1;
    ctx.drawImage(still, 0, 0);
    layer(phase, 1);
    layer((phase + 0.5) % 1, Math.abs(phase * 2 - 1));        // second layer hides the restart

    // pulsing glow on the moon and stars
    ctx.globalCompositeOperation = "lighter";
    STARS.forEach(([sx, sy, size], i) => {
      const x = sx * canvas.width, y = sy * canvas.height;
      const r = size * canvas.width * (1 + 0.2 * Math.sin(time / 350 + i * 2));
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, "rgba(255, 225, 130, 0.35)");
      glow.addColorStop(1, "rgba(255, 225, 130, 0)");
      ctx.globalAlpha = strength;
      ctx.fillStyle = glow;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    });
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    if (over || strength > 0.01) requestAnimationFrame(animate);
    else { running = false; ctx.drawImage(still, 0, 0); }
  }

  canvas.addEventListener("pointerenter", () => {
    over = true;
    if (!running && tiles.length) { running = true; requestAnimationFrame(animate); }
  });
  canvas.addEventListener("pointerleave", () => over = false);
})();

// ribbon bookmark that slides down as you scroll
const ribbon = document.createElement("div");
ribbon.style.cssText = `position:fixed; top:0; right:32px; width:26px; z-index:10; pointer-events:none;
  background:#c3a6ff; filter:drop-shadow(0 0 8px #c3a6ff);
  clip-path:polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 14px), 0 100%)`;
document.body.append(ribbon);

function moveRibbon() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const progress = max > 0 ? scrollY / max : 0;
  ribbon.style.height = 70 + progress * (innerHeight - 140) + "px";
}
addEventListener("scroll", moveRibbon, { passive: true });
addEventListener("resize", moveRibbon);
moveRibbon();
