// Stitch cursor, with his paw while you click
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    * { cursor: url(stitch.png) 6 1, auto !important; }
    html.clicking * { cursor: url(paw.png) 3 1, pointer !important; }
        a[href], a[href] *, button, .draggable, #painting { cursor: url(paw.png) 3 1, pointer !important; }
  </style>`);

  const press = down => document.documentElement.classList.toggle("clicking", down);
  addEventListener("pointerdown", () => press(true), true);
  addEventListener("pointerup", () => press(false), true);
  addEventListener("pointercancel", () => press(false), true);
  addEventListener("blur", () => press(false));
})();
