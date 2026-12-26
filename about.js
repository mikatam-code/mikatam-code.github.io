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

  // ---------- painting swirls where you hover ----------
  const canvas = document.querySelector("#painting");
  const ctx = canvas.getContext("2d");
  const art = new Image();
  const mouse = { x: 0, y: 0, over: false };
  let strength = 0, running = false;

  function paint() {
    strength += ((mouse.over ? 1 : 0) - strength) * 0.06;    // ease in and out
    ctx.drawImage(full, 0, 0);
    const radius = canvas.width * 0.22, rings = 40;
    if (strength > 0.01) {
      for (let i = 0; i < rings; i++) {
        const inward = i / rings;                              // 0 = edge, near 1 = centre
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, radius * (1 - inward), 0, Math.PI * 2);
        ctx.clip();
        ctx.translate(mouse.x, mouse.y);
        ctx.rotate(inward * inward * 3 * strength);
        ctx.translate(-mouse.x, -mouse.y);
        ctx.drawImage(full, 0, 0);
        ctx.restore();
      }
    }
    if (mouse.over || strength > 0.01) requestAnimationFrame(paint);
    else { running = false; ctx.drawImage(full, 0, 0); }
  }

  const full = document.createElement("canvas");            // resized copy of the painting
  art.onload = () => {
    canvas.width = full.width = Math.min(art.width, 900);
    canvas.height = full.height = canvas.width * art.height / art.width;
    full.getContext("2d").drawImage(art, 0, 0, full.width, full.height);
    ctx.drawImage(full, 0, 0);
  };
  art.src = "starry.jpg";

  canvas.addEventListener("pointermove", e => {
    const box = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - box.left) * canvas.width / box.width;
    mouse.y = (e.clientY - box.top) * canvas.height / box.height;
    mouse.over = true;
    if (!running) { running = true; paint(); }
  });
  canvas.addEventListener("pointerleave", () => mouse.over = false);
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
