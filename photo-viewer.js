(function () {
  const style = document.createElement("style");
  style.textContent = `
    .photo-viewer {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: grid;
      place-items: center;
      padding: 24px;
      background: rgba(25, 18, 21, .88);
    }
    .photo-viewer[hidden] { display: none; }
    .photo-viewer img {
      display: block;
      max-width: 94vw;
      max-height: 88vh;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 10px;
      box-shadow: 0 12px 50px rgba(0, 0, 0, .35);
    }
    .photo-viewer-close {
      position: fixed;
      top: 16px;
      right: 20px;
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 50%;
      background: white;
      color: #333;
      font: 28px/1 Arial, sans-serif;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const viewer = document.createElement("div");
  viewer.className = "photo-viewer";
  viewer.hidden = true;
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Expanded photo");

  const largeImage = document.createElement("img");
  const closeButton = document.createElement("button");
  closeButton.className = "photo-viewer-close";
  closeButton.type = "button";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Close photo");

  viewer.appendChild(largeImage);
  viewer.appendChild(closeButton);
  document.body.appendChild(viewer);

  function closeViewer() {
    viewer.hidden = true;
    largeImage.removeAttribute("src");
  }

  document.addEventListener("click", function (event) {
    const thumbnail = event.target.closest("#photo-grid img");
    if (!thumbnail) return;

    largeImage.src = thumbnail.src;
    largeImage.alt = thumbnail.alt || "Expanded memory photo";
    viewer.hidden = false;
  });

  closeButton.addEventListener("click", closeViewer);

  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) closeViewer();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !viewer.hidden) closeViewer();
  });
})();
