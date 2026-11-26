/**
 * ========================================================
 * AMENITIES SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.AMENITIES_DATA to update the Amenities section!
 */

window.AMENITIES_DATA = {
  eyebrow: "Premium lifestyle amenities",
  title: "A Lifestyle Beyond Ordinary",
  items: [
    {
      title: "Resort-Style Pools",
      description: "Expansive aquatic & leisure zones",
      icon: "fa-solid fa-water-ladder"
    },
    {
      title: "Landscaped Podium",
      description: "7 acres of gardens, lawns & trails",
      icon: "fa-solid fa-tree"
    },
    {
      title: "Wellness & Fitness",
      description: "Premium health, fitness & relaxation",
      icon: "fa-solid fa-spa"
    },
    {
      title: "Sports & Recreation",
      description: "Indoor & outdoor recreational facilities",
      icon: "fa-solid fa-table-tennis-paddle-ball"
    },
    {
      title: "Club & Social Spaces",
      description: "Elegant spaces for community gatherings",
      icon: "fa-solid fa-martini-glass-citrus"
    },
    {
      title: "Lifestyle Amenities",
      description: "Thoughtfully curated everyday facilities",
      icon: "fa-solid fa-gem"
    },
    {
      title: "Kid Play Area",
      description: "Safe & modern play zone",
      icon: "fa-solid fa-child-reaching"
    },
    {
      title: "Concierge Service 24*7",
      description: "Premium round-the-clock support",
      icon: "fa-solid fa-bell-concierge"
    }
  ]
};

(function injectAmenitiesStyles() {
  if (document.getElementById("amenities-section-styles")) return;
  var style = document.createElement("style");
  style.id = "amenities-section-styles";
  style.textContent = `
    .nx-amenities {
      width: 100%;
      padding: 40px 0;
      background: #f9f9f9;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 768px) { .nx-amenities { padding: 56px 0; } }

    .nx-amenities-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 16px;
    }
    .nx-amenities-header {
      text-align: center;
      margin-bottom: 56px;
    }
    .nx-amenities-eyebrow {
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 12px;
      display: block;
    }
    .nx-amenities-title {
      color: #111111 !important;
      font-size: 26px;
      font-weight: 700;
      margin: 0;
    }
    @media (min-width: 640px) { .nx-amenities-title { font-size: 32px; } }
    @media (min-width: 768px) { .nx-amenities-title { font-size: 38px; } }

    .nx-amenities-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 8px;
    }
    @media (min-width: 640px) {
      .nx-amenities-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
      }
    }
    @media (min-width: 768px) {
      .nx-amenities-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 28px;
      }
    }
    @media (min-width: 1024px) {
      .nx-amenities-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }

    .nx-amenity-card {
      background: #ffffff;
      border-radius: 20px;
      padding: 32px;
      text-align: center;
      border: 1px solid color-mix(in srgb, var(--theme-primary, #f5b800) 38%, #ffffff);
      box-shadow: 0 6px 25px rgba(0, 0, 0, 0.03);
      transition: all 0.3s ease;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .nx-amenity-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 35px rgba(245, 184, 0, 0.18);
      border-color: rgba(245, 184, 0, 0.5);
    }

    .nx-amenity-badge {
      width: 76px;
      height: 76px;
      border-radius: 9999px;
      background: color-mix(in srgb, var(--theme-primary, #f5b800) 15%, #ffffff);
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      margin-bottom: 24px;
      transition: all 0.3s ease;
      box-shadow: 0 4px 10px rgba(245, 184, 0, 0.12);
    }
    .nx-amenity-card:hover .nx-amenity-badge {
      background: var(--theme-primary, #f5b800);
      color: #111111;
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(245, 184, 0, 0.35);
    }

    .nx-amenity-title {
      color: #222222;
      font-weight: 700;
      font-size: 19px;
      margin: 0 0 10px 0;
      letter-spacing: -0.025em;
      transition: color 0.2s ease;
    }
    .nx-amenity-card:hover .nx-amenity-title { color: var(--theme-primary-dark, var(--theme-primary, #d49500)); }

    .nx-amenity-desc {
      color: #6c757d;
      font-size: 13.5px;
      line-height: 1.625;
      margin: 0;
    }
  `;
  document.head.appendChild(style);
})();

window.renderAmenitiesSection = function () {
  var data = window.AMENITIES_DATA;
  if (!data || !data.items) { var _s = document.querySelector("#amenities"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var section = document.querySelector("#amenities");
  if (!section) return;

  var cardsHtml = data.items
    .map(function (item, idx) {
      return (
        '<div class="nx-amenity-card" data-aos="fade-up" data-aos-delay="' + ((idx % 4) * 50) + '">' +
        '  <div class="nx-amenity-badge"><i class="' + item.icon + '"></i></div>' +
        '  <h4 class="nx-amenity-title">' + item.title + "</h4>" +
        '  <p class="nx-amenity-desc">' + item.description + "</p>" +
        "</div>"
      );
    })
    .join("");

  section.className = "nx-amenities";
  section.innerHTML =
    '<div class="nx-amenities-container">' +
    '  <div class="nx-amenities-header" data-aos="fade-up">' +
    '    <span class="nx-amenities-eyebrow">' + (data.eyebrow || "Premium lifestyle amenities") + "</span>" +
    '    <h2 class="nx-amenities-title">' + (data.title || "A Lifestyle Beyond Ordinary") + "</h2>" +
    "  </div>" +
    '  <div class="nx-amenities-grid">' + cardsHtml + "</div>" +
    "</div>";
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderAmenitiesSection);
} else {
  window.renderAmenitiesSection();
}
