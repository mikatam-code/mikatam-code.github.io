// Draggable book on the home page: click it to see what I'm reading
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    #openbook { width: clamp(110px, 15vw, 230px); left: 67%; top: 18%; }
    #last-read {
      position: fixed; z-index: 1000; display: flex; gap: 14px; padding: 14px; border-radius: 14px;
      background: #fffaf6; color: #2a2024; text-align: center; box-shadow: 0 12px 30px #0008, 0 0 20px #c3a6ff88;
      font: 1.05rem/1.2 "Cormorant Garamond", Georgia, serif;
      visibility: hidden; opacity: 0; translate: -30px 0; transition: .35s .25s;
    }
    #last-read.open { visibility: visible; opacity: 1; translate: 0 0; transition-delay: 0s; }
    #last-read figure { width: 140px; }
    #last-read small { display: block; margin-bottom: 8px; font-family: Times New Roman, sans-serif; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #a8415f;
      font-size: 0.70rem;   /* size of "Currently reading" / "Last read" */
    }
    #last-read stars { display: block; margin-top: 6px; font-family: Times New Roman; font-weight: 700;  color: #d2577a; font-size: 0.90 rem}
    #last-read img { display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 6px; box-shadow: 0 4px 10px #0004; }
    #last-read b { display: block; margin-top: 4px; }
  </style>`);

  // my books (change these when I start a new one)
  const BOOKS = [
    { label: "Currently reading", title: "Vine of Hearts", rating: "", author: "Julie Soto", cover: "vine.jpg" },
    { label: "Last read", title: "Love &amp; Gelato", rating: "★★★★☆", author: "Jenna Evans Welch", cover: "book.jpg" },
  ];

  document.querySelector(".cover").insertAdjacentHTML("beforeend",
    `<img class="draggable" id="openbook" src="openbook.png" alt="Open book: see what I'm reading" tabindex="0">`);
  document.body.insertAdjacentHTML("beforeend", `<aside id="last-read">${BOOKS.map(b => `
    <figure>
      <small>${b.label}</small>
      <img src="${b.cover}" alt="Cover of ${b.title}">
      <stars>${b.rating}</stars>
      <b>${b.title}</b>
      ${b.author}
    </figure>`).join("")}</aside>`);

  const book = document.querySelector("#openbook");
  const card = document.querySelector("#last-read");
  let start, offsetX, offsetY;

  // float in like the other items (effects.js runs before the book exists)
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const turn = document.querySelectorAll(".polaroid, .draggable").length - 1;   // goes last
    book.animate(
      [{ opacity: 0, translate: "0 80px", scale: 0.6 }, { opacity: 1, translate: "0 0", scale: 1 }],
      { duration: 900, delay: 200 + turn * 150, easing: "cubic-bezier(.3,1.5,.5,1)", fill: "backwards" });
  }

  const close = () => card.classList.remove("open");
  let wasOpen;

  // put the card on the right side of the book
  function toggle(open) {
    if (!open) return close();
    const box = book.getBoundingClientRect();
    const w = card.offsetWidth, h = card.offsetHeight;
    const x = Math.min(box.right + 14, innerWidth - w - 10);   // stays on screen
    const y = box.top + box.height / 2 - h / 2;
    card.style.left = x + "px";
    card.style.top = Math.max(10, Math.min(y, innerHeight - h - 10)) + "px";
    card.classList.add("open");
  }

  book.addEventListener("pointerdown", e => {
    e.preventDefault();
    start = { x: e.clientX, y: e.clientY };
    offsetX = e.clientX - book.offsetLeft;
    offsetY = e.clientY - book.offsetTop;
    wasOpen = card.classList.contains("open");
    close();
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
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) toggle(!wasOpen);
  });
  book.addEventListener("keydown", e => { if (e.key === "Enter") toggle(!card.classList.contains("open")); });

  // close it by clicking anywhere else, or by scrolling away
  addEventListener("pointerdown", e => { if (e.target !== book && !card.contains(e.target)) close(); });
  addEventListener("scroll", close, { passive: true });
})();
