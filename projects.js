// Projects section: folders that open when you hover
(() => {
  // ↓↓ paste your GitHub repository links between the quotes ↓↓
  const KINDLY_LINK  = "https://github.com/mikatam-code/Kindly";
  const BOBA_LINK    = "https://github.com/victoriahyyeung/bad-bubble-tea";
  const BIOTECH_LINK = "https://github.com/mikatam-code/BioMission";

  const projects = [
    {
      name: "Kindly", tab: "kindly", photo: "kindly.jpg", colour: "#f9dfe3", link: KINDLY_LINK, date: "",
      hook: "Plan your busy day by simply word-vomiting your plans to Kindly!",
      about: "Developed a 2D platformer inspired by Geometry Dash, implementing player movement, jumping mechanics, collision detection, and moving obstacles. Built keyboard controls and level progression while testing and debugging gameplay logic to improve responsiveness and ensure consistent game behaviour..",
      tags: ["Python", "JavaScript", "HTML/CSS", "FastAPI", "Gemini", "Steel.dev"]
    },
    {
      name: "Bad Bubble Tea", tab: "bad bubble tea", photo: "boba.jpg", colour: "#f6d3da", link: BOBA_LINK, date: "",
      hook: "Make bubble tea orders as quickly as possible for your cat customers with this cooking game!",
      about: "Developed an interactive bubble tea shop game featuring ingredient preparation, customer order management, and a scoring system. Implemented gameplay mechanics including fruit cutting and blending, tapioca cooking, ingredient spawning, order validation, animations, and screen transitions using object-oriented programming. Collaborated with a teammate through GitHub to build, test, and debug game functionality.",
      tags: ["Java", "Java Swing", "OOP", "GitHub"]
    },
    {
      name: "BioMission", tab: "biomission", photo: "biotech.jpg", colour: "#f3e4e1", link: BIOTECH_LINK, date: "",
      hook: "Navigate through the bloodstream and collect objects while avoiding obstacles with a friend. Defeat the bad virus at the end!",
      about: "Developed a 2D platformer inspired by Geometry Dash, implementing player movement, jumping mechanics, collision detection, and moving obstacles. Built keyboard controls and level progression while testing and debugging gameplay logic to improve responsiveness and ensure consistent game behaviour.",
      tags: ["Java"]
    }
  ];

  document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Pinyon+Script&display=swap">
  <style>
    #projects {
      position: relative; z-index: 1; min-height: 100svh;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      padding: 5svh 84px 5svh 24px;
    }
    .shelf { display: flex; width: 100%; height: max(640px, 90svh); font-family: "Cormorant Garamond", Georgia, serif; }
    .spine, .folder {
      position: relative; color: #2a2024; border-radius: 22px;
      background: repeating-linear-gradient(0deg, #ffffff55 0 1px, transparent 1px 4px), var(--c);
      box-shadow: 7px 0 14px -4px #5a283855, inset 1px 0 0 #fff;
    }
    .spine {
      --c: #f9dfe3; flex: 0 0 clamp(100px, 16vw, 190px); z-index: 10;
      display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 40px 8px 30px;
    }
    .cover-folder em {
      flex: 1; display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; rotate: 180deg; white-space: nowrap;
      font: clamp(3.5rem, min(8vw, 13svh), 8rem) "Pinyon Script", cursive; color: #b9536f;
    }
    .cover-folder .tab { --top: 110px; }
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
      background: #fff; border-radius: 7px; padding: 14px 3px; font-size: .95rem; text-transform: uppercase; letter-spacing: .08em; box-shadow: 0 1px 4px #0002;
    }
    .photo { height: 100%; overflow: hidden; box-shadow: 0 0 10px #0003; }
    .photo img { width: 100%; height: 100%; object-fit: cover; transition: scale .8s; }
    .folder:hover .photo, .folder:focus-within .photo { visibility: hidden; }

    .info {                                    /* sheet of paper inside the folder */
      position: absolute; top: 68px; bottom: 46px; left: 62px; right: 46px; overflow: auto;
      display: flex; flex-direction: column; justify-content: center; align-items: flex-start;
      justify-content: safe center; padding: 32px clamp(24px, 4vw, 64px);
      background: #fffaf6; box-shadow: 0 6px 18px #0003; line-height: 1.5; font-size: clamp(1.05rem, 2.3svh, 1.35rem);
      opacity: 0; translate: 0 30px; pointer-events: none; transition: .35s;
    }
    .info > * { max-width: 640px; flex-shrink: 0; }
    .folder:hover .info, .folder:focus-within .info { opacity: 1; translate: 0 0; pointer-events: auto; transition-delay: .25s; }
    .info h3 { font-size: clamp(2rem, 5.5svh, 3.6rem); font-weight: 600; line-height: 1; }
    .info small { font: 1.5rem "Pinyon Script", cursive; color: #cc6b86; }
    .info p { margin-top: 14px; }
    .info ul { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 20px 0; }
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
      .info { position: static; margin-top: 18px; opacity: 1; translate: none; pointer-events: auto; }
    }
  </style>`);

  const folders = projects.map((p, i) => `
    <article class="folder" tabindex="0" style="--c:${p.colour}; --top:${160 + i * 50}px; z-index:${9 - i}">
      <div class="tab"><span>${p.tab}</span></div>
      <div class="photo"><img src="${p.photo}" alt="" onerror="this.remove()"></div>
      <div class="info">
        <h3>${p.name}</h3>
        <small>${p.date}</small>
        <p><b>${p.hook}</b></p>
        <p>${p.about}</p>
        <ul>${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
        <a href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a>
      </div>
    </article>`).join("");

  // goes after the intro page
  (document.querySelector("#about") || document.querySelector(".cover")).insertAdjacentHTML("afterend",
    `<section id="projects"><div class="shelf">
       <div class="spine cover-folder">
         <div class="tab"></div>
         <em>projects</em>
       </div>${folders}
       <div class="spine end">
         <div class="snap"><img src="camera.png" alt=""></div>
         <p class="motto">curiosity<br>meets code.<br>ideas<br>drive<br>everything.<i>✦</i></p>
       </div>
     </div></section>`);
})();
