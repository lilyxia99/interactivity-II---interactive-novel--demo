// Play audio when clicking any element with data-play="#elementId"
document.addEventListener("click", (e) => {
  const playable = e.target.closest("[data-play]");
  if (playable) {
    const sel = playable.getAttribute("data-play");
    const audio = document.querySelector(sel);
    if (audio) {
      // iOS/Chrome require a user gesture (this click) — good to go:
      audio.currentTime = 0;
      audio.play().catch(() => {
        // If blocked, show a subtle hint
        playable.setAttribute("title", "Tap again to allow sound");
      });
    }
  }
});

// Also allow keyboard activation (Enter/Space) for accessibility
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && document.activeElement?.hasAttribute("data-play")) {
    e.preventDefault();
    const sel = document.activeElement.getAttribute("data-play");
    const audio = document.querySelector(sel);
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(()=>{});
    }
  }
});

// Toggle zoom on elements with class="zoomable"
function toggleZoom(el) {
  const pressed = el.classList.toggle("zoomed");
  el.setAttribute("aria-pressed", String(pressed));
}

document.addEventListener("click", (e) => {
  const zoom = e.target.closest(".zoomable");
  if (zoom) toggleZoom(zoom);
});

document.addEventListener("keydown", (e) => {
  const el = document.activeElement;
  if (el?.classList?.contains("zoomable") && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    toggleZoom(el);
  }
});
