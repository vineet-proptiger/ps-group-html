/**
 * ========================================================
 * GALLERY SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.GALLERY_DATA to update the Project Gallery section!
 */

window.GALLERY_DATA = {
  eyebrow: "PROJECT GALLERY",
  title: "Project Gallery",
  items: [
    {
      id: 1,
      src: "images/gallery/g1.webp",
      title: "Master Aerial View",
      category: "Township Overview",
      alt: (window.PROJECT_NAME || "Aroha by PS Group") + " — Master Aerial View"
    },
    {
      id: 2,
      src: "images/gallery/g5.webp",
      title: "Grand Clubhouse & Promenade",
      category: "Club & Architecture",
      alt: (window.PROJECT_NAME || "Aroha by PS Group") + " — Grand Clubhouse & Promenade"
    },
    {
      id: 3,
      src: "images/gallery/g2.webp",
      title: "Grand Entrance Lobby",
      category: "Tower Arrival",
      alt: (window.PROJECT_NAME || "Aroha by PS Group") + " — Grand Double Height Entrance Lobby"
    },
    {
      id: 4,
      src: "images/gallery/g4.webp",
      title: "Living & Dining Area",
      category: "Luxury Residences",
      alt: (window.PROJECT_NAME || "Aroha by PS Group") + " — Living and Dining Area"
    },
    {
      id: 5,
      src: "images/gallery/g3.webp",
      title: "Master Bedroom Suite",
      category: "Luxury Residences",
      alt: (window.PROJECT_NAME || "Aroha by PS Group") + " — Master Bedroom Suite"
    }
  ]
};

(function injectGalleryStyles() {
  if (document.getElementById("gallery-section-styles")) return;
  var style = document.createElement("style");
  style.id = "gallery-section-styles";
  style.textContent = `
    .nx-gallery {
      padding: 40px 0;
      background: #ffffff;
      overflow: hidden;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 768px) { .nx-gallery { padding: 56px 0; } }

    .nx-gallery-container {
      max-width: 1350px;
      margin: 0 auto;
      padding: 0 16px;
    }
    @media (min-width: 640px) { .nx-gallery-container { padding: 0 24px; } }

    .nx-gallery-header {
      text-align: center;
      margin-bottom: 48px;
    }
    .nx-gallery-eyebrow {
      display: block;
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 700;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 2.5px;
      margin-bottom: 8px;
    }
    .nx-gallery-title {
      color: #111111 !important;
      font-weight: 700;
      font-size: 26px;
      letter-spacing: -0.025em;
      margin: 0;
    }
    @media (min-width: 640px) { .nx-gallery-title { font-size: 32px; } }
    @media (min-width: 768px) { .nx-gallery-title { font-size: 38px; } }

    .nx-gallery-row1 {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }
    @media (min-width: 768px) {
      .nx-gallery-row1 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 1024px) {
      .nx-gallery-row1 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }

    .nx-gallery-row2 {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 1024px) {
      .nx-gallery-row2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    .nx-gallery-card {
      position: relative;
      cursor: pointer;
      overflow: hidden;
      border-radius: 20px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
      background: #f3f4f6;
      transition: all 0.3s ease;
    }
    .nx-gallery-card:hover {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12), 0 8px 10px -6px rgba(0, 0, 0, 0.08);
    }
    .nx-gallery-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.7s ease-in-out;
    }
    .nx-gallery-card:hover img { transform: scale(1.08); }

    .nx-gallery-overlay {
      position: absolute;
      inset: 0;
      background: rgba(34, 34, 34, 0.4);
      backdrop-filter: blur(2px);
      opacity: 0;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .nx-gallery-card:hover .nx-gallery-overlay { opacity: 1; }

    .nx-gallery-zoom-btn {
      width: 56px;
      height: 56px;
      border-radius: 9999px;
      background: #ffffff;
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
      transform: translateY(24px);
      transition: transform 0.3s ease;
    }
    .nx-gallery-card.is-large .nx-gallery-zoom-btn {
      width: 64px;
      height: 64px;
      font-size: 24px;
    }
    .nx-gallery-card:hover .nx-gallery-zoom-btn { transform: translateY(0); }

    .nx-lightbox {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.9);
      backdrop-filter: blur(8px);
      padding: 16px;
      font-family: 'Poppins', sans-serif;
    }
    .nx-lightbox.is-open { display: flex; }

    .nx-lightbox-close {
      position: absolute;
      top: 24px;
      right: 24px;
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      background: var(--theme-primary, #f5b800);
      color: #111111;
      border: none;
      font-size: 26px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
      transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
      z-index: 10;
    }
    .nx-lightbox-close:hover {
      background: #111111;
      color: var(--theme-hover-text, #fed215);
      transform: scale(1.05);
    }

    .nx-lightbox-stage {
      position: relative;
      width: 100%;
      max-width: 1024px;
      height: 80vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .nx-lightbox-stage img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border-radius: 8px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }
    .nx-lightbox-counter {
      position: absolute;
      bottom: -40px;
      left: 0;
      right: 0;
      text-align: center;
      color: rgba(255, 255, 255, 0.75);
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .nx-lightbox-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #ffffff;
      font-size: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
    }
    .nx-lightbox-nav:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-50%) scale(1.1);
    }
    .nx-lightbox-prev { left: 16px; }
    .nx-lightbox-next { right: 16px; }
    @media (min-width: 640px) {
      .nx-lightbox-prev { left: 32px; }
      .nx-lightbox-next { right: 32px; }
    }
  `;
  document.head.appendChild(style);
})();

window.renderGallerySection = function () {
  var data = window.GALLERY_DATA;
  if (!data || !data.items) { var _s = document.querySelector("#gallery"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var section = document.querySelector("#gallery");
  if (!section) return;

  var topRow = data.items.slice(0, 3);
  var bottomRow = data.items.slice(3, 5);

  var topHtml = topRow
    .map(function (img, idx) {
      return (
        '<div class="nx-gallery-card" data-gallery-idx="' + idx + '" style="aspect-ratio: 4 / 3;">' +
        '  <img src="' + img.src + '" alt="' + (img.alt || img.title || "") + '" loading="lazy" />' +
        '  <div class="nx-gallery-overlay">' +
        '    <div class="nx-gallery-zoom-btn"><i class="fa-solid fa-magnifying-glass-plus"></i></div>' +
        "  </div>" +
        "</div>"
      );
    })
    .join("");

  var bottomHtml = bottomRow
    .map(function (img, idx) {
      var actualIdx = idx + 3;
      return (
        '<div class="nx-gallery-card is-large" data-gallery-idx="' + actualIdx + '" style="aspect-ratio: 16 / 9;">' +
        '  <img src="' + img.src + '" alt="' + (img.alt || img.title || "") + '" loading="lazy" />' +
        '  <div class="nx-gallery-overlay">' +
        '    <div class="nx-gallery-zoom-btn"><i class="fa-solid fa-magnifying-glass-plus"></i></div>' +
        "  </div>" +
        "</div>"
      );
    })
    .join("");

  section.className = "nx-gallery gallery-section";
  section.innerHTML =
    '<div class="nx-gallery-container">' +
    '  <div class="nx-gallery-header">' +
    '    <span class="nx-gallery-eyebrow">' + (data.eyebrow || "PROJECT GALLERY") + "</span>" +
    '    <h2 class="nx-gallery-title">' + (data.title || "Project Gallery") + "</h2>" +
    "  </div>" +
    '  <div class="nx-gallery-row1">' + topHtml + "</div>" +
    '  <div class="nx-gallery-row2">' + bottomHtml + "</div>" +
    "</div>";

  // Ensure Lightbox exists once
  var lb = document.getElementById("nxGalleryLightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "nxGalleryLightbox";
    lb.className = "nx-lightbox";
    lb.innerHTML =
      '<button type="button" class="nx-lightbox-close" id="nxLightboxClose" aria-label="Close">×</button>' +
      '<div class="nx-lightbox-stage" id="nxLightboxStage">' +
      '  <img id="nxLightboxImg" src="" alt="" />' +
      '  <div class="nx-lightbox-counter" id="nxLightboxCounter"></div>' +
      "</div>" +
      '<button type="button" class="nx-lightbox-nav nx-lightbox-prev" id="nxLightboxPrev" aria-label="Previous">‹</button>' +
      '<button type="button" class="nx-lightbox-nav nx-lightbox-next" id="nxLightboxNext" aria-label="Next">›</button>';
    document.body.appendChild(lb);
  }

  var currentIdx = 0;
  var lbImg = document.getElementById("nxLightboxImg");
  var lbCounter = document.getElementById("nxLightboxCounter");

  function showLightbox(idx) {
    var items = window.GALLERY_DATA.items || [];
    if (!items.length) return;
    currentIdx = ((idx % items.length) + items.length) % items.length;
    lbImg.src = items[currentIdx].src;
    lbImg.alt = items[currentIdx].alt || items[currentIdx].title || "";
    lbCounter.textContent = "Image " + (currentIdx + 1) + " of " + items.length;
    lb.classList.add("is-open");
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
  }

  section.querySelectorAll(".nx-gallery-card").forEach(function (card) {
    card.addEventListener("click", function () {
      var idx = parseInt(card.getAttribute("data-gallery-idx"), 10) || 0;
      showLightbox(idx);
    });
  });

  lb.onclick = function () {
    closeLightbox();
  };
  document.getElementById("nxLightboxStage").onclick = function (e) {
    e.stopPropagation();
  };
  document.getElementById("nxLightboxClose").onclick = function (e) {
    e.stopPropagation();
    closeLightbox();
  };
  document.getElementById("nxLightboxPrev").onclick = function (e) {
    e.stopPropagation();
    showLightbox(currentIdx - 1);
  };
  document.getElementById("nxLightboxNext").onclick = function (e) {
    e.stopPropagation();
    showLightbox(currentIdx + 1);
  };

  if (!window._nxGalleryKeyBound) {
    window._nxGalleryKeyBound = true;
    document.addEventListener("keydown", function (e) {
      var lightboxEl = document.getElementById("nxGalleryLightbox");
      if (!lightboxEl || !lightboxEl.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showLightbox(currentIdx - 1);
      else if (e.key === "ArrowRight") showLightbox(currentIdx + 1);
    });
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderGallerySection);
} else {
  window.renderGallerySection();
}
