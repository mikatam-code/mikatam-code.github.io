// Draggable book on the home page: click it to see my last read
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    #openbook { width: clamp(110px, 15vw, 230px); left: 69%; top: 15%; }
    #last-read {
      position: fixed; top: 16px; right: 72px; z-index: 40;
      visibility: hidden; opacity: 0; translate: 30px 0; transition: .35s .25s;
    }
    #last-read.open { visibility: visible; opacity: 1; translate: 0 0; transition-delay: 0s; }
    #last-read div {
      width: 190px; padding: 14px; border-radius: 14px; background: #fffaf6; color: #2a2024; text-align: center;
      font-family: "Cormorant Garamond", Georgia, serif; line-height: 1.3; box-shadow: 0 12px 30px #0008, 0 0 20px #c3a6ff88;
    }
    #last-read img { display: block; width: 100%; border-radius: 6px; }
    #last-read small { display: block; margin: 10px 0 2px; letter-spacing: .2em; text-transform: uppercase; color: #a8415f; }
    #last-read b { display: block; font-size: 1.35rem; }
  </style>`);

  document.querySelector(".cover").insertAdjacentHTML("beforeend",
    `<img class="draggable" id="openbook" src="openbook.png" alt="Open book: see my last read" tabindex="0">`);
  document.body.insertAdjacentHTML("beforeend", `
    <aside id="last-read">
      <div>
        <img src="book.jpg" alt="Cover of Love & Gelato">
        <small>Last read</small>
        <b>Love &amp; Gelato</b>
        Jenna Evans Welch
      </div>
    </aside>`);

  const book = document.querySelector("#openbook");
  const card = document.querySelector("#last-read");
  let start, offsetX, offsetY;

  book.addEventListener("pointerdown", e => {
    e.preventDefault();
    start = { x: e.clientX, y: e.clientY };
    offsetX = e.clientX - book.offsetLeft;
    offsetY = e.clientY - book.offsetTop;
    book.style.zIndex = ++topLayer;              // topLayer comes from index.html
    book.setPointerCapture(e.pointerId);
  });

  book.addEventListener("pointermove", e => {
    if (!book.hasPointerCapture(e.pointerId)) return;
    book.style.left = (e.clientX - offsetX) + "px";
    book.style.top = (e.clientY - offsetY) + "px";
  });

  book.addEventListener("pointerup", e => {
    // barely moved means it was a click, not a drag
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) card.classList.toggle("open");
  });
  book.addEventListener("keydown", e => { if (e.key === "Enter") card.classList.toggle("open"); });

  // close it by clicking anywhere else, or by scrolling away
  const close = () => card.classList.remove("open");
  addEventListener("pointerdown", e => { if (e.target !== book && !card.contains(e.target)) close(); });
  addEventListener("scroll", close, { passive: true });
})();
