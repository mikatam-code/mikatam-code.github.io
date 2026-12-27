// Projects section
(() => {
  // ↓↓ paste your GitHub repository links between the quotes ↓↓
  const KINDLY_LINK = "https://github.com/mikatam-code";
  const BOBA_LINK   = "https://github.com/mikatam-code";

  const projects = [
    {
      name: "Kindly", date: "Sep 2026", colour: "#8fd8ff", link: KINDLY_LINK,
      about: "An AI planning buddy: tell it what you need to do in everyday words, and it builds a schedule without clashes.",
      how: "A FastAPI backend uses Gemini to understand requests and Steel.dev to research the web, while plain Python handles the timing so nothing overlaps.",
      tags: ["Python", "JavaScript", "HTML/CSS", "FastAPI", "Gemini", "Steel.dev"]
    },
    {
      name: "Bubble Tea Cafe Game", date: "May – Jun 2026", colour: "#ffe27a", link: BOBA_LINK,
      about: "Run your own boba shop: prep ingredients, make customers' orders and rack up points.",
      how: "Built with a teammate in Java Swing using object-oriented design, with events driving the fruit cutting, blending, tapioca cooking and order checks.",
      tags: ["Java", "Java Swing", "OOP", "GitHub"]
    }
  ];

  document.head.insertAdjacentHTML("beforeend", `<style>
    #projects {
      position: relative; z-index: 1; min-height: 100svh;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 40px; padding: 60px 6vw;
    }
    #projects h2 { font-size: clamp(2.5rem, 6vw, 4.5rem); text-shadow: 0 0 8px #c3a6ff, 0 0 30px #8fd8ff; }
    .cards { display: flex; flex-wrap: wrap; justify-content: center; gap: 32px; }
    .card {
      flex: 1 1 300px; max-width: 440px; padding: 28px; line-height: 1.6;
      border: 1px solid var(--c); border-radius: 18px; background: #ffffff0a;
      box-shadow: 0 0 14px -4px var(--c);
      opacity: 0; translate: 0 50px; transition: opacity .7s, translate .7s, box-shadow .3s, scale .3s;
    }
    .card.show { opacity: 1; translate: 0 0; }
    .card:hover { scale: 1.03; box-shadow: 0 0 30px var(--c); }
    .card h3 { font-size: 1.6rem; color: var(--c); line-height: 1.3; }
    .card small { opacity: .6; }
    .card p { margin-top: 14px; }
    .card ul { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 18px 0; }
    .card li { font-size: .75rem; border: 1px solid #ffffff33; border-radius: 20px; padding: 2px 10px; }
    .card a { color: var(--c); font-weight: 700; text-decoration: none; }
  </style>`);

  const cards = projects.map(p => `
    <article class="card" style="--c:${p.colour}">
      <h3>${p.name}</h3>
      <small>${p.date}</small>
      <p>${p.about}</p>
      <p><b>How I made it:</b> ${p.how}</p>
      <ul>${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
      <a href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a>
    </article>`).join("");

  // goes after the intro page
  (document.querySelector("#about") || document.querySelector(".cover")).insertAdjacentHTML("afterend",
    `<section id="projects"><h2>Projects</h2><div class="cards">${cards}</div></section>`);

  const watcher = new IntersectionObserver(list => list.forEach(c =>
    c.target.classList.toggle("show", c.isIntersecting)), { threshold: 0.2 });
  document.querySelectorAll(".card").forEach(c => watcher.observe(c));
})();
