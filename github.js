// Click the laptop to see my last 30 days on GitHub
(() => {
  const USER = "mikatam-code";

  document.head.insertAdjacentHTML("beforeend", `<style>
    #github-card {
      position: fixed; z-index: 1000; width: 160px; padding: 14px 12px; display: block; text-decoration: none; border-radius: 14px;
      background: #fffaf6; color: #2a2024; text-align: center; font: 14px Arial, sans-serif;
      box-shadow: 0 12px 30px #0008, 0 0 20px #c3a6ff88;
      visibility: hidden; opacity: 0; scale: .9; transition: opacity .25s, scale .25s, visibility .25s;
    }
    #github-card.open { visibility: visible; opacity: 1; scale: 1; }
    #github-card .days { display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, 14px); grid-auto-columns: 14px; gap: 4px; justify-content: center; margin: 10px 0; }
    #github-card .days span { border-radius: 4px; background: #ebe6f2; }
    #github-card .days .l1 { background: #dccbff; }
    #github-card .days .l2 { background: #c3a6ff; }
    #github-card .days .l3 { background: #9b72e8; }
    #github-card .days .l4 { background: #6b43b5; }
    #github-card b { display: block; padding: 7px; border-radius: 30px; background: #f9dfe3; color: #a8415f; }
    #github-card:hover b { background: #c3a6ff; color: #fff; }
    #github-card small {
      color: #e879a8;
      }
  </style>`);

  document.body.insertAdjacentHTML("beforeend", `
    <a id="github-card" href="https://github.com/${USER}" target="_blank" rel="noopener">
      <small>mikatam-code</small>
      <div class="total">last 30 days</div>
      <div class="days"></div>
      <b>open GitHub ↗</b>
    </a>`);

  const laptop = document.querySelector("#laptop");
  const card = document.querySelector("#github-card");
  const total = card.querySelector(".total");

  // one empty square for each of the last 30 days, lined up by weekday like GitHub
  const squares = {};
  for (let i = 29; i >= 0; i--) {
    const day = new Date();
    day.setDate(day.getDate() - i);
    const square = document.createElement("span");
    if (i === 29) square.style.gridRowStart = day.getDay() + 1;
    squares[day.toLocaleDateString("en-CA")] = square;   // en-CA gives 2026-12-31
    card.querySelector(".days").append(square);
  }

  // colour them in with real data
  fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
    .then(res => { if (!res.ok) throw new Error(res.status); return res.json(); })
    .then(data => {
      let sum = 0;
      data.contributions.forEach(({ date, count, level }) => {
        if (!squares[date]) return;
        squares[date].className = "l" + level;
        squares[date].title = `${count} on ${date}`;
        sum += count;
      });
      total.textContent = `${sum} contribution${sum === 1 ? "" : "s"} in 30 days`;
    })
    .catch(() => total.textContent = "couldn't load, try later");

  // put the card left of the laptop (above it if there's no room)
  function place() {
    const box = laptop.getBoundingClientRect();
    const w = card.offsetWidth, h = card.offsetHeight;
    let x = box.left - w - 14;
    let y = box.top + box.height / 2 - h / 2;
    if (x < 10) { x = box.left; y = box.top - h - 14; }
    card.style.left = Math.max(10, x) + "px";
    card.style.top = Math.max(10, Math.min(y, innerHeight - h - 10)) + "px";
  }

  const close = () => card.classList.remove("open");
  let start, wasOpen;

  laptop.addEventListener("pointerdown", e => {
    start = { x: e.clientX, y: e.clientY };
    wasOpen = card.classList.contains("open");
    close();
  });
  laptop.addEventListener("pointerup", e => {
    // barely moved means it was a click, not a drag
    if (!wasOpen && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) {
      place();
      card.classList.add("open");
    }
  });

  // close it by clicking anywhere else, or by scrolling away
  addEventListener("pointerdown", e => { if (e.target !== laptop && !card.contains(e.target)) close(); });
  addEventListener("scroll", close, { passive: true });
})();
