// Play click.wav on every user click
(() => {
  const SRC = "click.wav";
  const MIN_GAP_MS = 45; // prevents double-firing on overlapping pointer/click events

  let lastPlayed = 0;
  let audioCtx = null;
  let buffer = null;
  let loading = null;

  function loadBuffer() {
    if (buffer) return Promise.resolve(buffer);
    if (loading) return loading;

    loading = fetch(SRC)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${SRC}`);
        return res.arrayBuffer();
      })
      .then((data) => {
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          audioCtx = new Ctx();
        }
        return audioCtx.decodeAudioData(data);
      })
      .then((decoded) => {
        buffer = decoded;
        return buffer;
      })
      .catch(() => null);

    return loading;
  }

  async function playClick() {
    const now = performance.now();
    if (now - lastPlayed < MIN_GAP_MS) return;
    lastPlayed = now;

    // Prefer Web Audio so rapid clicks can overlap cleanly
    try {
      const decoded = await loadBuffer();
      if (decoded && audioCtx) {
        if (audioCtx.state === "suspended") await audioCtx.resume();
        const source = audioCtx.createBufferSource();
        source.buffer = decoded;
        source.connect(audioCtx.destination);
        source.start(0);
        return;
      }
    } catch {
      // Fall back to HTMLAudioElement below
    }

    const fallback = new Audio(SRC);
    fallback.volume = 0.7;
    fallback.play().catch(() => {});
  }

  // Capture phase ensures it still triggers even if a widget stops propagation
  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    playClick();
  }, { capture: true, passive: true });
})();
