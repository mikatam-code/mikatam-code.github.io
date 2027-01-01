// Tiny note when hovering over the things on the home page
(() => {
  const CLICKABLE = ["openbook", "laptop"];

  document.head.insertAdjacentHTML("beforeend", `<style>
    #hint {
      position: fixed; z-index: 999; translate: -50% -50%; pointer-events: none; white-space: nowrap;
      padding: 5px 12px; border-radius: 20px; background: #0d1030dd; color: #fff; border: 1px solid #c3a6ff;
      font: 13px Arial, sans-serif;
      opacity: 0; transition: opacity .2s;
    }
  </style>`);
  document.body.insertAdjacentHTML("beforeend", `<span id="hint"></span>`);
  const hint = document.querySelector("#hint");
  const hide = () => hint.style.opacity = 0;

  document.querySelectorAll(".draggable").forEach(item => {
    item.addEventListener("pointerenter", () => {
      const box = item.getBoundingClientRect();
      hint.textContent = CLICKABLE.includes(item.id) ? "drag or click" : "drag";
      hint.style.left = box.left + box.width / 2 + "px";
      hint.style.top = box.top + box.height / 2 + "px";
      hint.style.opacity = 1;
    });
    item.addEventListener("pointerleave", hide);
    item.addEventListener("pointerdown", hide);
  });
  addEventListener("scroll", hide, { passive: true });
})();
