// Click the sunglasses to switch sunset colours on and off
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    #sunset {
      position: fixed; inset: 0; z-index: 2000; pointer-events: none;
      background: linear-gradient(#3a1250, #8c2456 55%, #b4531c);
      mix-blend-mode: screen; opacity: 0; transition: opacity 1.2s;
    }
    #sunset.on { opacity: .85; }
  </style>`);

  document.body.insertAdjacentHTML("beforeend", `<div id="sunset"></div>`);

  const glasses = document.querySelector("#sunglasses");
  let start;

  glasses.addEventListener("pointerdown", e => start = { x: e.clientX, y: e.clientY });
  glasses.addEventListener("pointerup", e => {
    // barely moved means it was a click, not a drag
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5)
      document.querySelector("#sunset").classList.toggle("on");
  });
})();
