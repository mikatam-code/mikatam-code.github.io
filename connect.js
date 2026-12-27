// Toronto clock + "Let's Connect" page
(() => {
  // ↓↓ put your own details between the quotes ↓↓
  const EMAIL    = "you@example.com";
  const GITHUB   = "https://github.com/mikatam-code";
  const LINKEDIN = "https://www.linkedin.com/";
  const DEVPOST  = "https://devpost.com/";

  document.head.insertAdjacentHTML("beforeend", `<style>
    #clock {
      position: fixed; top: 18px; left: 22px; z-index: 20; font-size: .8rem;
      letter-spacing: .1em; text-shadow: 0 0 8px #8fd8ff; pointer-events: none;
    }
    #connect {
      position: relative; z-index: 1; min-height: 100svh;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 28px; padding: 60px 6vw 90px; text-align: center;
    }
    #connect h2 {
      font-size: clamp(3.5rem, 11vw, 10rem); line-height: 1.05;
      text-shadow: 0 0 10px #c3a6ff, 0 0 40px #8fd8ff;
    }
    #connect > p { max-width: 560px; line-height: 1.7; }
    .mail { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
    .mail a, .mail button {
      font-family: inherit; font-weight: 700;
      font-size: clamp(1.1rem, 2.6vw, 1.8rem); padding: 18px 30px; border-radius: 14px;
      color: #fff; background: transparent; text-decoration: none; cursor: pointer;
      transition: background .3s, color .3s, border-color .3s, box-shadow .3s;
    }
    .mail a      { border: 2px solid #8fd8ff; }
    .mail button { border: 2px solid #c3a6ff; min-width: 6.5em; }
    .mail a:hover      { background: #8fd8ff; color: #0d1030; box-shadow: 0 0 28px #8fd8ff; }
    .mail button:hover { background: #ffe27a; border-color: #ffe27a; color: #0d1030; box-shadow: 0 0 28px #ffe27a; }
    .socials { display: flex; gap: 36px; margin-top: 50px; }
    .socials a { color: inherit; text-decoration: none; transition: color .2s, text-shadow .2s; }
    .socials a:hover { color: #ffe27a; text-shadow: 0 0 10px #ffe27a; }
  </style>`);

  // ---------- "Let's Connect" page, after the last section ----------
  const sections = document.querySelectorAll("section");
  sections[sections.length - 1].insertAdjacentHTML("afterend", `
    <section id="connect">
      <h2>Let's Connect.</h2>
      <p>I'm always open to new opportunities, good conversations and fun collaborations. Whether you have a project in mind or just want to say hi, I'd love to hear from you!</p>
      <div class="mail">
        <a href="mailto:${EMAIL}">${EMAIL}</a>
        <button type="button">Copy</button>
      </div>
      <nav class="socials">
        <a href="${GITHUB}" target="_blank" rel="noopener">GitHub ↗</a>
        <a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a href="${DEVPOST}" target="_blank" rel="noopener">Devpost ↗</a>
      </nav>
    </section>`);

  const button = document.querySelector(".mail button");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      button.textContent = "Copied!";
    } catch {                                   // backup way of copying
      const box = document.createElement("textarea");
      box.value = EMAIL;
      document.body.append(box);
      box.select();
      button.textContent = document.execCommand("copy") ? "Copied!" : "Failed";
      box.remove();
    }
    setTimeout(() => button.textContent = "Copy", 1500);
  };

  // ---------- clock ----------
  document.body.insertAdjacentHTML("beforeend", `<div id="clock"></div>`);
  const clock = document.querySelector("#clock");
  const tick = () => clock.textContent = "TORONTO · " + new Date().toLocaleTimeString("en-US",
    { timeZone: "America/Toronto", hour: "numeric", minute: "2-digit" });
  tick();
  setInterval(tick, 1000);
})();
