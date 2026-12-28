// Projects section: folders that open when you hover
(() => {
  // ↓↓ paste your GitHub repository links between the quotes ↓↓
  const KINDLY_LINK  = "https://github.com/mikatam-code";
  const BOBA_LINK    = "https://github.com/mikatam-code";
  const BIOTECH_LINK = "https://github.com/mikatam-code";

  const projects = [
    {
      name: "Kindly", tab: "kindly · ai planner", photo: "kindly.jpg", colour: "#f9dfe3", link: KINDLY_LINK, date: "Sep 2026",
      about: "Tell it your plans in everyday words and get back a schedule with no clashes.",
      how: "FastAPI backend, Gemini to understand requests, Steel.dev for web research and plain Python for timing.",
      tags: ["Python", "JavaScript", "HTML/CSS", "FastAPI", "Gemini", "Steel.dev"]
    },
    {
      name: "Bubble Tea Cafe", tab: "bubble tea cafe", photo: "boba.jpg", colour: "#f6d3da", link: BOBA_LINK, date: "May – Jun 2026",
      about: "Run a boba shop: prep ingredients, fill customers' orders and score points.",
      how: "Built with a teammate in Java Swing using object-oriented, event-driven design.",
      tags: ["Java", "Java Swing", "OOP", "GitHub"]
    },
    {
      name: "Biotech Adventure", tab: "biotech adventure", photo: "biotech.jpg", colour: "#f3e4e1", link: BIOTECH_LINK, date: "",
      about: "A 2D platform game inspired by Geometry Dash: jump the obstacles and make it through each level.",
      how: "Coded movement, jumping, collisions and keyboard controls in Java, then tested and debugged to make it feel responsive.",
      tags: ["Java"]
    }
  ];

  document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Pinyon+Script&display=swap">
  <style>
    #projects {
      position: relative; z-index: 1; min-height: 100svh;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      padding: 5svh 5vw;
    }
    .shelf { display: flex; width: 100%; max-width: max(1000px, 90svh); height: max(640px, 90svh); font-family: "Cormorant Garamond", Georgia, serif; }
    .spine, .folder {
      position: relative; color: #2a2024; border-radius: 22px;
      background: repeating-linear-gradient(0deg, #ffffff55 0 1px, transparent 1px 4px), var(--c);
      box-shadow: 7px 0 14px -4px #5a283855, inset 1px 0 0 #fff;
    }
    .spine {
      --c: #f9dfe3; flex: 0 0 clamp(100px, 16vw, 190px); z-index: 10;
      display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 40px 8px 30px;
    }
    .cover-folder h2 { font-size: clamp(2rem, 4.4vw, 4rem); font-weight: 600; line-height: .95; text-transform: uppercase; text-align: center; }
    .cover-folder em {
      flex: 1; display: flex; align-items: center; writing-mode: vertical-rl; rotate: 180deg; white-space: nowrap;
      font: clamp(4rem, min(9vw, 14svh), 8.5rem) "Pinyon Script", cursive; color: #b9536f;
    }
    .cover-folder .tab { --top: 34px; height: 130px; }
    .motto { text-align: center; font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; line-height: 2; }
    .end { --c: #f1ebe8; flex: 0 0 clamp(100px, 13vw, 150px); z-index: 1; margin-left: -20px; padding: 40px 14px 30px 30px; }
    .snap { width: 100%; height: 66%; display: flex; align-items: center; background: #e9cbd1; box-shadow: 0 0 10px #0003; overflow: hidden; }
    .snap img { width: 100%; height: 100%; object-fit: contain; rotate: 90deg; scale: 1.6; }
    .motto i { display: block; font-style: normal; font-size: 1.5rem; color: #cc6b86; }

    .folder {
      flex: 1 1 0; min-width: 0; margin-left: -20px; padding: 40px 18px 18px 34px; outline: none;
      transition: flex-grow .6s cubic-bezier(.3,1.2,.4,1), scale .5s, translate .5s, box-shadow .4s;
    }
    .folder:hover, .folder:focus-within { flex-grow: 7; scale: 1.05; translate: 0 -26px; box-shadow: 0 22px 40px #0008; }

    .tab {                                     /* the bump that sticks out of each folder */
      position: absolute; top: var(--top); right: -28px; z-index: 2; width: 29px; height: 210px;
      display: flex; align-items: center; justify-content: flex-start;
      background: var(--c); border-radius: 0 18px 18px 0; box-shadow: 7px 2px 9px -5px #5a283877;
    }
    .tab::before, .tab::after { content: ""; position: absolute; left: 0; width: 18px; height: 18px; }
    .tab::before { top: -18px; background: radial-gradient(circle at 100% 0, transparent 17.5px, var(--c) 18px); }
    .tab::after { bottom: -18px; background: radial-gradient(circle at 100% 100%, transparent 17.5px, var(--c) 18px); }
    .tab span {
      writing-mode: vertical-rl; rotate: 180deg; white-space: nowrap; margin-left: -4px;
      background: #fff; border-radius: 7px; padding: 14px 3px; font-size: 1.05rem; box-shadow: 0 1px 4px #0002;
    }
    .photo { height: 100%; overflow: hidden; box-shadow: 0 0 10px #0003; }
    .photo img { width: 100%; height: 100%; object-fit: cover; transition: scale .8s; }
    .folder:hover img { scale: 1.06; }

    .info {                                    /* paper note taped onto the photo */
      position: absolute; left: 48px; bottom: 34px; width: min(400px, calc(100% - 84px));
      padding: 26px 24px 20px; background: #fffaf6; box-shadow: 0 10px 24px #0004;
      line-height: 1.35; font-size: 1.08rem; rotate: -1.5deg;
      opacity: 0; translate: 0 30px; pointer-events: none; transition: .35s;
    }
    .info::before { content: ""; position: absolute; top: -12px; left: 50%; translate: -50%; width: 100px; height: 24px; background: #e7a9b8aa; rotate: 2deg; }
    .folder:hover .info, .folder:focus-within .info { opacity: 1; translate: 0 0; pointer-events: auto; transition-delay: .2s; }
    .info h3 { font-size: 2rem; font-weight: 600; text-transform: uppercase; line-height: 1; }
    .info small { font: 1.5rem "Pinyon Script", cursive; color: #cc6b86; }
    .info p { margin-top: 6px; }
    .info ul { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 12px 0; }
    .info li { font-size: .85rem; background: #f9dfe3; padding: 1px 10px; border-radius: 20px; }
    .info a { color: #a8415f; font-weight: 600; }

    @media (max-width: 800px) {               /* phones: stack, info always showing */
      .shelf { flex-direction: column; height: auto; gap: 14px; }
      .spine { flex-basis: auto; padding: 20px; margin: 0; }
      .end { display: none; }
      .cover-folder em { writing-mode: horizontal-tb; rotate: none; justify-content: center; font-size: 4rem; }
      .motto, .tab { display: none; }
      .folder { flex: none; margin: 0; padding: 14px; }
      .folder:hover, .folder:focus-within { translate: none; scale: 1; }
      .photo { height: 180px; }
      .info { position: static; width: auto; margin-top: 18px; opacity: 1; translate: none; pointer-events: auto; }
    }
  </style>`);

  const folders = projects.map((p, i) => `
    <article class="folder" tabindex="0" style="--c:${p.colour}; --top:${110 + i * 50}px; z-index:${9 - i}">
      <div class="tab"><span>${p.tab}</span></div>
      <div class="photo"><img src="${p.photo}" alt=""></div>
      <div class="info">
        <h3>${p.name}</h3>
        <small>${p.date}</small>
        <p>${p.about}</p>
        <p><b>How I made it:</b> ${p.how}</p>
        <ul>${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
        <a href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a>
      </div>
    </article>`).join("");

  // goes after the intro page
  (document.querySelector("#about") || document.querySelector(".cover")).insertAdjacentHTML("afterend",
    `<section id="projects"><div class="shelf">
       <div class="spine cover-folder">
         <div class="tab"></div>
         <h2>Mika<br>Tam</h2>
         <em>projects</em>
       </div>${folders}
       <div class="spine end">
         <div class="snap"><img src="camera.png" alt=""></div>
         <p class="motto">curiosity<br>meets code.<br>ideas<br>drive<br>everything.<i>✦</i></p>
       </div>
     </div></section>`);
})();
