// Toronto clock + "Let's Connect" page
(() => {
  // ↓↓ put your own details between the quotes ↓↓
  const EMAIL    = "bemikatam@gmail.com";
  const GITHUB   = "https://github.com/mikatam-code";
  const LINKEDIN = "https://www.linkedin.com/in/mika-tam";
  const DEVPOST  = "https://devpost.com/bemikatam";

  document.head.insertAdjacentHTML("beforeend", `<style>
    #clock {
      position: fixed; top: 18px; left: 22px; z-index: 20; font-size: .8rem;
      letter-spacing: .1em; text-shadow: 0 0 8px #8fd8ff; pointer-events: none;
    }
    #connect {
      position: relative; z-index: 1; min-height: 100svh;
      display: flex; flex-direction: column; justify-content: center; padding: 80px 9vw 24px;
      font-family: "Cormorant Garamond", Georgia, serif; color: #fdeef2;
      background: radial-gradient(circle at 74% 48%, #f6a9c055, transparent 42%);
    }
    .contact { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 40px; }
    .words-side { flex: 1 1 420px; min-width: 0; }
    #connect h2 { font-size: clamp(4rem, 10vw, 9.5rem); font-weight: 500; line-height: .85; }
    #connect h2 em { display: block; font: 1.15em "Pinyon Script", cursive; color: #f6b6c8; padding-left: .35em; }
    .intro { max-width: 460px; margin: 36px 0; font-size: 1.4rem; line-height: 1.5; }
    .label { font-size: .8rem; letter-spacing: .25em; text-transform: uppercase; color: #f6b6c8; }
    .mail { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; margin: 8px 0 36px; }
    .mail a {
      color: inherit; text-decoration: none; font-size: clamp(1.5rem, 3vw, 2.6rem); overflow-wrap: anywhere;
      border-bottom: 1px solid #f6b6c8; transition: color .3s;
    }
    .mail a:hover { color: #f6b6c8; }
    .mail button {
      font: 600 .8rem "Cormorant Garamond", Georgia, serif; letter-spacing: .2em; color: inherit; background: transparent;
      border: 1px solid #f6b6c8; border-radius: 30px; padding: 9px 18px; transition: .3s;
    }
    .mail button:hover { background: #f6b6c8; color: #0d1030; }
    .socials { display: flex; flex-wrap: wrap; gap: 30px; }
    .socials a { color: inherit; text-decoration: none; font-size: 1.2rem; transition: .25s; }
    .socials a:hover { color: #f6b6c8; translate: 0 -3px; }
    .phone { width: min(36vw, 62svh, 500px); margin: 0 auto; filter: drop-shadow(0 26px 30px #0009); animation: float 5s ease-in-out infinite; }
    .phone:hover { animation: ring .2s linear infinite; }
    @keyframes float { 50% { translate: 0 -14px; } }
    @keyframes ring { 0%, 100% { rotate: -3deg; } 50% { rotate: 3deg; } }
    #connect footer { margin-top: 56px; padding-top: 16px; border-top: 1px solid #ffffff22; font-size: .9rem; opacity: .7; }

    @media (max-width: 800px) { .phone { width: 70vw; } }
  </style>`);

  // ---------- "Let's Connect" page, after the last section ----------
  const sections = document.querySelectorAll("section");
  sections[sections.length - 1].insertAdjacentHTML("afterend", `
    <section id="connect">
      <div class="contact">
        <div class="words-side">
          <h2>Let's<em>Connect.</em></h2>
          <p class="intro">I'm always down for good conversations and new opportunities. Let's build something great together.</p>
          <p class="label">Don't hesitate to reach out!</p>
          <div class="mail">
            <a href="mailto:${EMAIL}">${EMAIL}</a>
            <button type="button">COPY</button>
          </div>
          <nav class="socials">
            <a href="${LINKEDIN}" target="_blank" rel="noopener">💼 LinkedIn ↗</a>
            <a href="${GITHUB}" target="_blank" rel="noopener">🐙 GitHub ↗</a>
            <a href="${DEVPOST}" target="_blank" rel="noopener">🚀 Devpost ↗</a>
          </nav>
        </div>
        <img class="phone" src="phone.png" alt="Pink rotary telephone">
      </div>
      <footer>© 2026 Mika Tam</footer>
    </section>`);

  const button = document.querySelector(".mail button");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      button.textContent = "COPIED!";
    } catch {                                   // backup way of copying
      const box = document.createElement("textarea");
      box.value = EMAIL;
      document.body.append(box);
      box.select();
      button.textContent = document.execCommand("copy") ? "COPIED!" : "FAILED";
      box.remove();
    }
    setTimeout(() => button.textContent = "COPY", 1500);
  };

  // ---------- clock ----------
  document.body.insertAdjacentHTML("beforeend", `<div id="clock"></div>`);
  const clock = document.querySelector("#clock");
  const tick = () => clock.textContent = "ET · " + new Date().toLocaleTimeString("en-US",
    { timeZone: "America/Toronto", hour: "numeric", minute: "2-digit" });
  tick();
  setInterval(tick, 1000);
})();
