// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee", // + 'ee' for trasparency.
  });

  // Click-to-zoom for video thumbnails (medium-zoom only handles images).
  // The larger "data-zoom-src" file is fetched only when a thumbnail is clicked.
  document.querySelectorAll("video[data-video-zoomable]").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      var overlay = document.createElement("div");
      overlay.style.cssText =
        "position:fixed;inset:0;z-index:1050;display:flex;align-items:center;justify-content:center;cursor:zoom-out;" +
        "background:" +
        getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") +
        "ee;opacity:0;transition:opacity 0.2s;";

      var big = document.createElement("video");
      big.src = thumb.dataset.zoomSrc || thumb.currentSrc || thumb.src;
      big.autoplay = true;
      big.loop = true;
      big.muted = true;
      big.playsInline = true;
      big.style.cssText = "max-width:90vw;max-height:90vh;border-radius:4px;box-shadow:0 4px 24px rgba(0,0,0,0.3);";
      overlay.appendChild(big);

      function close() {
        document.removeEventListener("keydown", onKey);
        overlay.style.opacity = "0";
        setTimeout(function () {
          overlay.remove();
        }, 200);
      }
      function onKey(e) {
        if (e.key === "Escape") close();
      }
      overlay.addEventListener("click", close);
      document.addEventListener("keydown", onKey);

      document.body.appendChild(overlay);
      requestAnimationFrame(function () {
        overlay.style.opacity = "1";
      });
    });
  });
});
