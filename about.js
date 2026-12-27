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

  // ---------- the painting is made of tiny beads that twirl under your mouse ----------
  const canvas = document.querySelector("#painting");
  const ctx = canvas.getContext("2d");
  const art = new Image();
  const BEAD = 5;          // bead size: smaller number = smaller beads
  const RADIUS = 140;      // size of the twirl
  const SPEED = 0.05;      // twirl speed

  const sheet = document.createElement("canvas");          // the painting cut into round beads
  const mouse = { x: 0, y: 0, over: false };
  let beads = [], direction = 1, running = false;

  art.onload = () => {
    canvas.width = sheet.width = 780;
    canvas.height = sheet.height = Math.round(780 * art.height / art.width / BEAD) * BEAD;

    const dot = document.createElement("canvas");
    dot.width = dot.height = BEAD;
    const d = dot.getContext("2d");
    d.arc(BEAD / 2, BEAD / 2, BEAD / 2, 0, Math.PI * 2);
    d.fill();

    const c = sheet.getContext("2d");
    c.drawImage(art, 0, 0, sheet.width, sheet.height);
    c.globalCompositeOperation = "destination-in";
    c.fillStyle = c.createPattern(dot, "repeat");
    c.fillRect(0, 0, sheet.width, sheet.height);

    beads = [];
    for (let y = 0; y < sheet.height; y += BEAD)
      for (let x = 0; x < sheet.width; x += BEAD)
        beads.push({ x, y, angle: 0, cx: x, cy: y });
    ctx.drawImage(sheet, 0, 0);
  };
  art.src = "starry.jpg";

  function twirl() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let moving = false;
    for (const b of beads) {
      const near = mouse.over ? 1 - Math.hypot(b.x - mouse.x, b.y - mouse.y) / RADIUS : 0;
      if (near > 0) {                                      // spin, faster near the centre
        if (!b.angle) { b.cx = mouse.x; b.cy = mouse.y; }
        b.cx += (mouse.x - b.cx) * 0.15;
        b.cy += (mouse.y - b.cy) * 0.15;
        b.angle = (b.angle + direction * SPEED * near) % (Math.PI * 2);
      } else if (b.angle) {                                // glide back home
        if (Math.abs(b.angle) > Math.PI) b.angle -= Math.sign(b.angle) * Math.PI * 2;
        b.angle *= 0.94;
        if (Math.abs(b.angle) < 0.005) b.angle = 0;
      }
      let x = b.x, y = b.y;
      if (b.angle) {
        moving = true;
        const cos = Math.cos(b.angle), sin = Math.sin(b.angle);
        const dx = b.x - b.cx, dy = b.y - b.cy;
        x = b.cx + dx * cos - dy * sin;
        y = b.cy + dx * sin + dy * cos;
      }
      ctx.drawImage(sheet, b.x, b.y, BEAD, BEAD, x, y, BEAD, BEAD);
    }
    if (mouse.over || moving) requestAnimationFrame(twirl);
    else running = false;
  }

  // circle your mouse to choose the direction, then it keeps going by itself
  let last = null, heading = null;
  canvas.addEventListener("pointermove", e => {
    const box = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - box.left) * canvas.width / box.width;
    mouse.y = (e.clientY - box.top) * canvas.height / box.height;
    mouse.over = true;
    if (last && Math.hypot(mouse.x - last.x, mouse.y - last.y) > 12) {
      const step = { x: mouse.x - last.x, y: mouse.y - last.y };
      if (heading) {
        const turn = heading.x * step.y - heading.y * step.x;
        if (Math.abs(turn) > 60) direction = Math.sign(turn);
      }
      heading = step;
      last = null;
    }
    last = last || { x: mouse.x, y: mouse.y };
    if (!running && beads.length) { running = true; twirl(); }
  });
  canvas.addEventListener("pointerleave", () => { mouse.over = false; last = heading = null; });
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
