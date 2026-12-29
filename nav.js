// Menu bar at the top
(() => {
  const pages = [["Home", ".cover"], ["About", "#about"], ["Projects", "#projects"], ["Contact", "#connect"]];

  document.head.insertAdjacentHTML("beforeend", `<style>
    #menu {
      position: fixed; top: 10px; left: 50%; translate: -50%; z-index: 30; display: flex; gap: 4px; padding: 5px;
      background: #0d1030cc; border: 1px solid #ffffff33; border-radius: 40px; backdrop-filter: blur(8px);
    }
    #menu a { color: #fff; text-decoration: none; font-size: .85rem; padding: 6px 18px; border-radius: 30px; transition: .25s; }
    #menu a:hover { box-shadow: 0 0 14px #8fd8ff; }
    #menu a.active { background: #c3a6ff; color: #0d1030; font-weight: 700; }

    /* make room for the menu above the folders */
    #projects { padding-top: 66px; padding-bottom: 20px; }
    #projects .shelf { height: max(560px, calc(100svh - 110px)); }
    #projects .folder .tab, #projects .cover-folder .tab { margin-top: -60px; }   /* keeps tabs off the motto */

    @media (max-width: 700px) { #clock { display: none; } #menu a { padding: 6px 10px; } }
  </style>`);

  document.body.insertAdjacentHTML("beforeend",
    `<nav id="menu">${pages.map(([name], i) => `<a href="#" data-i="${i}">${name}</a>`).join("")}</nav>`);

  const links = [...document.querySelectorAll("#menu a")];
  const top = i => i === 0 ? 0 : document.querySelector(pages[i][1]).offsetTop;

  links.forEach((link, i) => link.addEventListener("click", e => {
    e.preventDefault();
    scrollTo({ top: top(i), behavior: "smooth" });
  }));

  // highlight the page you're on
  function highlight() {
    let current = 0;
    pages.forEach((_, i) => { if (scrollY >= top(i) - innerHeight / 2) current = i; });
    links.forEach((link, i) => link.classList.toggle("active", i === current));
  }
  addEventListener("scroll", highlight, { passive: true });
  highlight();
})();
