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
      display: flex; flex-direction: column; justify-content: center;
      padding: 80px 8vw 28px; text-align: left;
      background: radial-gradient(circle at 85% 25%, #3b2462cc, transparent 55%);
    }
    .label { font-size: .75rem; font-weight: 700; letter-spacing: .25em; color: #8fd8ff; }
    .top { padding-bottom: 18px; border-bottom: 1px solid #ffffff33; }
    #connect h2 {
      font-size: clamp(4rem, 13vw, 12rem); line-height: .95; letter-spacing: -.04em; margin: 32px 0;
      color: #fff; text-shadow: 0 0 12px #c3a6ff, 0 0 48px #8fd8ff88;
    }
    #connect h2 span { color: #ffe27a; text-shadow: 0 0 18px #ffe27a; }
    .intro { max-width: 520px; font-size: 1.15rem; line-height: 1.7; margin-bottom: 40px; }

    .mail { display: flex; border-block: 1px solid #ffffff33; }
    .mail a, .mail button {
      color: #fff; background: transparent; border: 0; cursor: pointer; font-family: inherit;
      text-decoration: none; transition: background .3s, color .3s, box-shadow .3s;
    }
    .mail a { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 26px 20px 26px 0; }
    .mail strong { display: block; margin-top: 8px; font-size: clamp(1.3rem, 4vw, 3.5rem); overflow-wrap: anywhere; }
    .mail i { font-style: normal; font-size: 2rem; transition: translate .3s; }
    .mail button { width: clamp(90px, 14vw, 180px); border-left: 1px solid #ffffff33; font-weight: 700; letter-spacing: .15em; }
    .mail a:hover { background: linear-gradient(90deg, #8fd8ff, #c3a6ff); color: #0d1030; padding-left: 20px; box-shadow: 0 0 30px #8fd8ff88; }
    .mail a:hover .label { color: #0d1030; }
    .mail a:hover i { translate: 6px -6px; }
    .mail button:hover { background: #ffe27a; color: #0d1030; box-shadow: 0 0 30px #ffe27a88; }

    .socials { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 32px; }
    .socials a {
      color: #fff; text-decoration: none; font-weight: 700; padding: 10px 22px;
      border: 1px solid #ffffff33; border-radius: 40px; transition: .25s;
    }
    .socials a:hover { border-color: #c3a6ff; box-shadow: 0 0 18px #c3a6ff; translate: 0 -4px; }
    #connect footer { margin-top: 60px; font-size: .75rem; opacity: .6; }
  </style>`);

  // ---------- "Let's Connect" page, after the last section ----------
  const sections = document.querySelectorAll("section");
  sections[sections.length - 1].insertAdjacentHTML("afterend", `
    <section id="connect">
      <p class="label top">CONTACT</p>
      <h2>Let's<br>Connect<span>.</span></h2>
      <p class="intro">I'm open to new opportunities, good conversations and fun collaborations. Have something in mind, or just want to say hi? I'd love to hear from you!</p>
      <div class="mail">
        <a href="mailto:${EMAIL}">
          <span><span class="label">DROP ME A LINE</span><strong>${EMAIL}</strong></span>
          <i>↗</i>
        </a>
        <button type="button">COPY</button>
      </div>
      <nav class="socials">
        <a href="${LINKEDIN}" target="_blank" rel="noopener">💼 LinkedIn ↗</a>
        <a href="${GITHUB}" target="_blank" rel="noopener">🐙 GitHub ↗</a>
        <a href="${DEVPOST}" target="_blank" rel="noopener">🚀 Devpost ↗</a>
      </nav>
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
