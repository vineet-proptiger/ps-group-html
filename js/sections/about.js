/**
 * ========================================================
 * OVERVIEW / ABOUT SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.OVERVIEW_DATA (or window.ABOUT_DATA) to update the Overview section!
 */

window.OVERVIEW_DATA = {
  eyebrow: "Premium Development",
  title: "Overview",
  image: "images/about/about.webp",
  imageAlt: "About " + (window.PROJECT_NAME || "Aroha by PS Group") + ", New Launch Projects in Newtown Action Area II",
  impressionLabel: "Artistic Impression",
  readMoreText: "Read More",
  readLessText: "Read Less",

  paragraphs: [
    '<strong style="color:#111111;">' + (window.PROJECT_NAME || "Aroha by PS Group") + ', New Launch Projects in Newtown Action Area II</strong> brings a legacy of engineering excellence to Kolkata, with a premium residential development spanning 22 acres. The project reflects decades of expertise and quality. Planned with extensive green areas and a modern architectural design, it will offer thoughtfully designed high-rise residences, refined architecture, contemporary living spaces, and a well-planned community.',
    "Featuring 3 & 4 BHK luxury residences across 12 premium towers rising up to G+29/30 floors, the project embodies modern sophistication, extensive landscaped open greens, premium lifestyle amenities, and only 4 apartments per core."
  ],

  features: [
    {
      icon: "fa-solid fa-circle-check",
      title: "Land Parcel",
      description: "22 acres Sprawling Land"
    },
    {
      icon: "fa-solid fa-circle-check",
      title: "Total Towers & Floors",
      description: "12 towers (G+29/30 Floors)"
    },
    {
      icon: "fa-solid fa-circle-check",
      title: "Configuration",
      description: "3 & 4 BHK Apartments"
    },
    {
      icon: "fa-solid fa-circle-check",
      title: "Low Density",
      description: "Only 4 apartments per core"
    }
  ]
};

window.ABOUT_DATA = window.OVERVIEW_DATA;

(function injectOverviewStyles() {
  if (document.getElementById("overview-section-styles")) return;
  var style = document.createElement("style");
  style.id = "overview-section-styles";
  style.textContent = `
    .nx-overview {
      width: 100%;
      padding: 40px 0;
      background: #ffffff;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 768px) { .nx-overview { padding: 56px 0; } }

    .nx-overview-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px;
    }
    .nx-overview-row {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    @media (min-width: 1024px) {
      .nx-overview-row {
        flex-direction: row;
        margin: 0 -12px;
      }
    }

    .nx-overview-img-col {
      width: 100%;
      margin-bottom: 40px;
      display: flex;
      justify-content: center;
    }
    @media (min-width: 1024px) {
      .nx-overview-img-col {
        width: 50%;
        padding: 0 12px;
        margin-bottom: 0;
        position: sticky;
        top: 96px;
      }
    }

    .nx-overview-img-box {
      position: relative;
      width: 100%;
      max-width: 480px;
      aspect-ratio: 1 / 1;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 10px 35px rgba(0, 0, 0, 0.08);
    }
    .nx-overview-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .nx-overview-impression {
      position: absolute;
      right: 8px;
      bottom: 50%;
      transform: translateY(50%) rotate(-90deg);
      transform-origin: center right;
      pointer-events: none;
    }
    .nx-overview-impression span {
      color: #e0e0e0;
      font-size: 10px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
    }

    .nx-overview-content-col {
      width: 100%;
    }
    @media (min-width: 1024px) {
      .nx-overview-content-col {
        width: 50%;
        padding: 0 12px 0 64px;
      }
    }

    .nx-overview-eyebrow {
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 12px;
      display: block;
    }
    .nx-overview-heading {
      color: #111111 !important;
      font-size: 25px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 16px 0;
    }
    @media (min-width: 640px) { .nx-overview-heading { font-size: 30px; } }
    @media (min-width: 768px) { .nx-overview-heading { font-size: 38px; } }

    .nx-overview-desc-wrap {
      margin-bottom: 20px;
    }
    @media (min-width: 1024px) { .nx-overview-desc-wrap { padding-right: 24px; } }

    .nx-overview-desc {
      color: #6c757d;
      font-size: 15px;
      line-height: 1.7;
      text-align: justify;
    }
    .nx-overview-desc.is-clamped {
      display: -webkit-box;
      -webkit-line-clamp: 5;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .nx-overview-desc p {
      margin: 0 0 12px 0;
    }
    .nx-overview-desc p:last-child {
      margin-bottom: 0;
    }

    .nx-overview-toggle {
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 600;
      font-size: 14.5px;
      margin-top: 8px;
      background: transparent;
      border: none;
      padding: 0;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      font-family: 'Poppins', sans-serif;
    }
    .nx-overview-toggle:hover { text-decoration: underline; }
    .nx-overview-toggle svg {
      width: 16px;
      height: 16px;
      transition: transform 0.3s ease;
    }
    .nx-overview-toggle.is-expanded svg {
      transform: rotate(180deg);
    }

    .nx-overview-features {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      margin-top: 24px;
      margin-bottom: 32px;
    }
    @media (min-width: 640px) { .nx-overview-features { gap: 24px; } }

    .nx-overview-feature {
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }
    @media (min-width: 640px) { .nx-overview-feature { gap: 12px; } }

    .nx-overview-feature-icon {
      margin-top: 2px;
      flex-shrink: 0;
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-size: 18px;
    }
    @media (min-width: 640px) { .nx-overview-feature-icon { font-size: 22px; } }

    .nx-overview-feature h5 {
      color: #222222;
      font-weight: 700;
      font-size: 13.5px;
      margin: 0 0 4px 0;
      line-height: 1.375;
    }
    @media (min-width: 640px) { .nx-overview-feature h5 { font-size: 16px; } }

    .nx-overview-feature p {
      color: #6c757d;
      font-size: 12px;
      margin: 0;
      line-height: 1.5;
    }
    @media (min-width: 640px) { .nx-overview-feature p { font-size: 14px; } }
  `;
  document.head.appendChild(style);
})();

window.renderOverviewSection = function () {
  var data = window.OVERVIEW_DATA || window.ABOUT_DATA;
  if (!data) { var _s = document.querySelector("#overview"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var section = document.querySelector("#overview");
  if (!section) return;

  var paragraphsHtml = (data.paragraphs || [])
    .map(function (p) {
      return "<p>" + p + "</p>";
    })
    .join("");

  var featuresHtml = (data.features || [])
    .map(function (f) {
      return (
        '<div class="nx-overview-feature">' +
        '  <div class="nx-overview-feature-icon"><i class="' + f.icon + '"></i></div>' +
        "  <div>" +
        "    <h5>" + f.title + "</h5>" +
        "    <p>" + f.description + "</p>" +
        "  </div>" +
        "</div>"
      );
    })
    .join("");

  section.className = "nx-overview";
  section.innerHTML =
    '<div class="nx-overview-container">' +
    '  <div class="nx-overview-row">' +
    '    <div class="nx-overview-img-col">' +
    '      <div class="nx-overview-img-box">' +
    '        <img src="' + (data.image || "images/about/about.webp") + '" alt="' + (data.imageAlt || "Overview") + '" />' +
    '        <div class="nx-overview-impression"><span>' + (data.impressionLabel || "Artistic Impression") + "</span></div>" +
    "      </div>" +
    "    </div>" +
    '    <div class="nx-overview-content-col">' +
    '      <div class="section-heading">' +
    '        <span class="nx-overview-eyebrow">' + (data.eyebrow || "Premium Development") + "</span>" +
    '        <h2 class="nx-overview-heading">' + (data.title || "Overview") + "</h2>" +
    '        <div class="nx-overview-desc-wrap">' +
    '          <div class="nx-overview-desc is-clamped" id="nxOverviewDesc">' +
               paragraphsHtml +
    "          </div>" +
    '          <button type="button" class="nx-overview-toggle" id="nxOverviewToggle">' +
    '            <span id="nxOverviewToggleText">' + (data.readMoreText || "Read More") + "</span>" +
    '            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
    '              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"></path>' +
    "            </svg>" +
    "          </button>" +
    "        </div>" +
    '        <div class="nx-overview-features">' +
               featuresHtml +
    "        </div>" +
    "      </div>" +
    "    </div>" +
    "  </div>" +
    "</div>";

  var descEl = document.getElementById("nxOverviewDesc");
  var toggleBtn = document.getElementById("nxOverviewToggle");
  var toggleText = document.getElementById("nxOverviewToggleText");
  var isExpanded = false;

  if (toggleBtn && descEl && toggleText) {
    toggleBtn.addEventListener("click", function () {
      isExpanded = !isExpanded;
      if (isExpanded) {
        descEl.classList.remove("is-clamped");
        toggleBtn.classList.add("is-expanded");
        toggleText.textContent = data.readLessText || "Read Less";
      } else {
        descEl.classList.add("is-clamped");
        toggleBtn.classList.remove("is-expanded");
        toggleText.textContent = data.readMoreText || "Read More";
      }
    });
  }
};

window.renderAboutSection = window.renderOverviewSection;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderOverviewSection);
} else {
  window.renderOverviewSection();
}
