(function () {
  const container = document.querySelector("[data-split-slider]");
  if (!container) return;

  const overlay = container.querySelector("[data-split-overlay]");
  const handle = container.querySelector("[data-split-handle]");
  const range = container.querySelector("[data-split-range]");

  let dragging = false;

  function setPosition(percent) {
    const clamped = Math.max(4, Math.min(96, percent));
    if (overlay) overlay.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    if (handle) handle.style.left = `${clamped}%`;
    if (range) range.value = String(Math.round(clamped));
  }

  function updateFromClientX(clientX) {
    const rect = container.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(percent);
  }

  container.addEventListener("pointerdown", (e) => {
    dragging = true;
    container.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  container.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  container.addEventListener("pointerup", () => {
    dragging = false;
  });

  if (range) {
    range.addEventListener("input", (e) => setPosition(Number(e.target.value)));
  }

  setPosition(50);
})();