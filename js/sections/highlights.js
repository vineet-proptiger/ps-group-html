/**
 * ========================================================
 * HIGHLIGHTS SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.HIGHLIGHTS_DATA to update the Project Highlights section!
 */

window.HIGHLIGHTS_DATA = {
  eyebrow: "PROJECT HIGHLIGHTS",
  title: "Highlights of " + (window.PROJECT_NAME || "Aroha by PS Group"),
  items: [
    {
      title: "Well-Connected Location",
      description: "Easy reach to Biswa Bangla Sarani, Major Arterial Road, and VIP Road - key routes that make commuting simpler for daily travel.",
      icon: "fa-solid fa-road"
    },
    {
      title: "Large 22-acre Development",
      description: "Spread over expansive acreage with master-planned residences across iconic high-rise towers, featuring lush central greens and landscaped open spaces.",
      icon: "fa-solid fa-tree-city"
    },
    {
      title: "Premium Lifestyle Amenities",
      description: "Enjoy exclusive access to a grand clubhouse featuring a swimming pool, state-of-the-art gymnasium, indoor games, and dedicated wellness zones.",
      icon: "fa-solid fa-gem"
    },
    {
      title: "Spacious Home Formats",
      description: "3 BHK and 4 BHK homes planned for families who want extra room for children, guests or working from home.",
      icon: "fa-solid fa-house-chimney"
    },
    {
      title: "Growing New Kolkata Belt",
      description: "Located in an area that has been seeing steady residential growth, with more housing and infrastructure coming up around it.",
      icon: "fa-solid fa-bullseye"
    },
    {
      title: "Good Long-Term Potential",
      description: "A large land parcel in a developing corridor can be worth watching for both end use and long-term value.",
      icon: "fa-solid fa-sack-dollar"
    }
  ]
};

(function injectHighlightsStyles() {
  if (document.getElementById("highlights-section-styles")) return;
  var style = document.createElement("style");
  style.id = "highlights-section-styles";
  style.textContent = `
    .nx-highlights {
      width: 100%;
      padding: 40px 0;
      background: #fafafa;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 768px) { .nx-highlights { padding: 56px 0; } }

    .nx-highlights-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 16px;
    }
    .nx-highlights-header {
      text-align: center;
      max-width: 1024px;
      margin: 0 auto 48px;
    }
    .nx-highlights-eyebrow {
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      margin-bottom: 10px;
      display: block;
    }
    .nx-highlights-title {
      color: #111111 !important;
      font-size: 26px;
      font-weight: 700;
      margin: 0;
      line-height: 1.25;
    }
    @media (min-width: 640px) { .nx-highlights-title { font-size: 32px; } }
    @media (min-width: 768px) { .nx-highlights-title { font-size: 38px; white-space: nowrap; } }

    .nx-highlights-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 768px) {
      .nx-highlights-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px;
      }
    }
    @media (min-width: 1024px) {
      .nx-highlights-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .nx-highlight-card {
      position: relative;
      background: #ffffff;
      border-radius: 20px;
      padding: 28px;
      border: 1px solid color-mix(in srgb, var(--theme-primary, #f5b800) 38%, #ffffff);
      box-shadow: 0 6px 25px rgba(0, 0, 0, 0.03);
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .nx-highlight-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 36px rgba(245, 184, 0, 0.18);
      border-color: rgba(245, 184, 0, 0.6);
    }

    .nx-highlight-top {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }
    .nx-highlight-icon {
      width: 52px;
      height: 52px;
      min-width: 52px;
      min-height: 52px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--theme-primary, #f5b800) 15%, #ffffff);
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      transition: all 0.3s ease;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      flex-shrink: 0;
    }
    .nx-highlight-card:hover .nx-highlight-icon {
      background: var(--theme-primary, #f5b800);
      color: #111111;
      transform: scale(1.05);
    }
    .nx-highlight-title {
      color: #222222;
      font-weight: 700;
      font-size: 17px;
      line-height: 1.375;
      margin: 0;
      transition: color 0.2s ease;
    }
    @media (min-width: 640px) { .nx-highlight-title { font-size: 18px; } }
    .nx-highlight-card:hover .nx-highlight-title { color: var(--theme-primary-dark, var(--theme-primary, #d49500)); }

    .nx-highlight-desc {
      color: #6c757d;
      font-size: 14.5px;
      font-weight: 500;
      line-height: 1.65;
      margin: 0;
    }

    .nx-highlight-bar {
      width: 48px;
      height: 3px;
      background: rgba(245, 184, 0, 0.3);
      border-radius: 9999px;
      margin-top: 24px;
      transition: all 0.3s ease;
    }
    .nx-highlight-card:hover .nx-highlight-bar {
      background: var(--theme-primary, #f5b800);
      width: 100%;
    }
  `;
  document.head.appendChild(style);
})();

window.renderHighlightsSection = function () {
  var data = window.HIGHLIGHTS_DATA;
  if (!data || !data.items) { var _s = document.querySelector("#highlights"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var section = document.querySelector("#highlights");
  if (!section) return;

  var cardsHtml = data.items
    .map(function (item, idx) {
      return (
        '<div class="nx-highlight-card" data-aos="fade-up" data-aos-delay="' + (idx * 50) + '">' +
        "  <div>" +
        '    <div class="nx-highlight-top">' +
        '      <div class="nx-highlight-icon"><i class="' + item.icon + '"></i></div>' +
        '      <h4 class="nx-highlight-title">' + item.title + "</h4>" +
        "    </div>" +
        '    <p class="nx-highlight-desc">' + item.description + "</p>" +
        "  </div>" +
        '  <div class="nx-highlight-bar"></div>' +
        "</div>"
      );
    })
    .join("");

  section.className = "nx-highlights";
  section.innerHTML =
    '<div class="nx-highlights-container">' +
    '  <div class="nx-highlights-header" data-aos="fade-up">' +
    '    <span class="nx-highlights-eyebrow">' + (data.eyebrow || "PROJECT HIGHLIGHTS") + "</span>" +
    '    <h2 class="nx-highlights-title">' + (data.title || "Highlights") + "</h2>" +
    "  </div>" +
    '  <div class="nx-highlights-grid">' +
         cardsHtml +
    "  </div>" +
    "</div>";
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderHighlightsSection);
} else {
  window.renderHighlightsSection();
}
