/**
 * ========================================================
 * MASTER PLAN & FLOOR PLANS SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.MASTERPLAN_DATA (or window.FLOORPLAN_DATA) to update live!
 */

window.MASTERPLAN_DATA = {
  eyebrow: "MASTER PLAN & FLOOR PLANS",
  title: "Planned Around Light & Views",
  masterTabLabel: "Master Plan",
  floorTabLabel: "Floor Plans",

  masterPlan: {
    image: "images/masterplan/masterplan.webp",
    alt: (window.PROJECT_NAME || "Aroha by PS Group") + " Master Plan",
    ctaText: "Click to Unlock High-Res Master Plan"
  },

  floorPlans: [
    {
      type: "3 BHK",
      size: "Size: 1,400 - 1,700 SQ.FT.",
      image: "images/masterplan/2bhk.webp",
      alt: "3 BHK Floor Plan",
      ctaText: "Unlock Floor Plan"
    },
    {
      type: "4 BHK",
      size: "Size: 1,900 - 2,200 SQ.FT.",
      image: "images/masterplan/3bhk.webp",
      alt: "4 BHK Floor Plan",
      ctaText: "Unlock Floor Plan"
    }
  ]
};

window.FLOORPLAN_DATA = window.MASTERPLAN_DATA;

if (typeof window.openLeadModal !== "function") {
  window.openLeadModal = function () {
    var modalEl = document.getElementById("leadModal");
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  };
}

(function injectMasterPlanStyles() {
  if (document.getElementById("masterplan-section-styles")) return;
  var style = document.createElement("style");
  style.id = "masterplan-section-styles";
  style.textContent = `
    .nx-masterplan {
      width: 100%;
      padding: 40px 0;
      background: #ffffff;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 768px) { .nx-masterplan { padding: 56px 0; } }

    .nx-mp-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px;
    }
    @media (min-width: 640px) { .nx-mp-container { padding: 0 24px; } }

    .nx-mp-header {
      text-align: center;
      max-width: 768px;
      margin: 0 auto 40px;
    }
    .nx-mp-eyebrow {
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      margin-bottom: 10px;
      display: block;
    }
    @media (min-width: 640px) { .nx-mp-eyebrow { font-size: 14px; } }

    .nx-mp-title {
      color: #111111 !important;
      font-size: 26px;
      font-weight: 700;
      margin: 0;
      line-height: 1.25;
    }
    @media (min-width: 640px) { .nx-mp-title { font-size: 32px; } }
    @media (min-width: 768px) { .nx-mp-title { font-size: 38px; } }

    .nx-mp-tabs-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 40px;
    }
    .nx-mp-tabs {
      display: inline-flex;
      max-width: 100%;
      padding: 5px;
      border-radius: 9999px;
      background: #f3f4f6;
      border: 1px solid #e5e7eb;
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);
    }
    .nx-mp-tab {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 18px;
      border-radius: 9999px;
      font-size: 13px;
      font-weight: 700;
      white-space: nowrap;
      border: none;
      background: transparent;
      color: #495057;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 640px) {
      .nx-mp-tabs { padding: 6px; }
      .nx-mp-tab { gap: 8px; padding: 10px 32px; font-size: 14.5px; }
    }
    .nx-mp-tab:hover { color: #111111; }
    .nx-mp-tab.active {
      background: var(--theme-primary, #f5b800);
      color: var(--theme-btn-text, #111111);
      box-shadow: 0 6px 20px rgba(245, 184, 0, 0.4);
    }

    .nx-mp-master-wrap {
      max-width: 920px;
      margin: 0 auto;
    }
    .nx-mp-master-card {
      background: #ffffff;
      border-radius: 24px;
      box-shadow: 0 10px 35px rgba(0, 0, 0, 0.06);
      border: 1px solid #e5e7eb;
      overflow: hidden;
      cursor: pointer;
    }
    .nx-mp-master-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10;
      background: #f9fafb;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    @media (min-width: 640px) {
      .nx-mp-master-stage { aspect-ratio: 16 / 9; padding: 32px; }
    }
    .nx-mp-master-stage img,
    .nx-mp-fp-stage img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: blur(6px);
      transition: transform 0.5s ease;
    }
    .nx-mp-master-card:hover .nx-mp-master-stage img,
    .nx-mp-fp-card:hover .nx-mp-fp-stage img {
      transform: scale(1.05);
    }

    .nx-mp-lock-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.25);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background-color 0.2s ease;
    }
    .nx-mp-master-card:hover .nx-mp-lock-overlay { background: rgba(0, 0, 0, 0.35); }

    .nx-mp-lock-circle {
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      background: #ffffff;
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
    }
    .nx-mp-unlock-pill {
      background: #ffffff;
      color: #111111;
      padding: 10px 20px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 700;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
      display: flex;
      align-items: center;
      gap: 8px;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    @media (min-width: 640px) { .nx-mp-unlock-pill { font-size: 14px; } }
    .nx-mp-unlock-pill i { color: var(--theme-primary-dark, var(--theme-primary, #b87e00)); transition: color 0.2s ease; }
    .nx-mp-master-card:hover .nx-mp-unlock-pill,
    .nx-mp-fp-card:hover .nx-mp-unlock-pill {
      background: var(--theme-primary, #f5b800);
      color: #111111;
    }
    .nx-mp-master-card:hover .nx-mp-unlock-pill i,
    .nx-mp-fp-card:hover .nx-mp-unlock-pill i {
      color: #111111;
    }

    .nx-mp-fp-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      max-width: 850px;
      margin: 0 auto;
    }
    @media (min-width: 768px) {
      .nx-mp-fp-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 32px;
      }
    }
    .nx-mp-fp-card {
      background: #ffffff;
      border-radius: 22px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
      overflow: hidden;
      border: 1px solid #f3f4f6;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .nx-mp-fp-card:hover {
      box-shadow: 0 16px 40px rgba(245, 184, 0, 0.18);
      border-color: rgba(245, 184, 0, 0.5);
    }
    .nx-mp-fp-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      background: #f9fafb;
      padding: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid #f3f4f6;
      overflow: hidden;
    }
    .nx-mp-fp-lock-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.2);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background-color 0.2s ease;
    }
    .nx-mp-fp-card:hover .nx-mp-fp-lock-overlay { background: rgba(0, 0, 0, 0.3); }
    .nx-mp-fp-lock-circle {
      width: 40px;
      height: 40px;
      border-radius: 9999px;
      background: #ffffff;
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .nx-mp-fp-pill {
      background: #ffffff;
      color: #111111;
      padding: 8px 16px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 700;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 6px;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .nx-mp-fp-pill i { color: var(--theme-primary-dark, var(--theme-primary, #b87e00)); }
    .nx-mp-fp-card:hover .nx-mp-fp-pill { background: var(--theme-primary, #f5b800); color: #111111; }
    .nx-mp-fp-card:hover .nx-mp-fp-pill i { color: #111111; }

    .nx-mp-fp-info {
      padding: 20px 16px;
      text-align: center;
    }
    .nx-mp-fp-info h4 {
      color: #111111;
      font-weight: 700;
      font-size: 20px;
      margin: 0;
    }
    @media (min-width: 640px) { .nx-mp-fp-info h4 { font-size: 22px; } }
    .nx-mp-fp-info p {
      color: #6c757d;
      font-size: 14px;
      font-weight: 600;
      margin: 4px 0 0 0;
    }
  `;
  document.head.appendChild(style);
})();

window.renderMasterPlanSection = function () {
  var data = window.MASTERPLAN_DATA || window.FLOORPLAN_DATA;
  if (!data) { var _s = document.querySelector("#masterplan"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var section = document.querySelector("#masterplan, #floor-plan");
  if (!section) return;

  var activeTab = "master";

  var masterHtml =
    '<div class="nx-mp-master-wrap" data-aos="fade-up">' +
    '  <div class="nx-mp-master-card" onclick="if(window.openLeadModal){window.openLeadModal();}">' +
    '    <div class="nx-mp-master-stage">' +
    '      <img src="' + data.masterPlan.image + '" alt="' + data.masterPlan.alt + '" loading="lazy" />' +
    '      <div class="nx-mp-lock-overlay">' +
    '        <div class="nx-mp-lock-circle"><i class="fa-solid fa-lock"></i></div>' +
    '        <span class="nx-mp-unlock-pill">' +
    '          <i class="fa-solid fa-file-arrow-down"></i>' +
               data.masterPlan.ctaText +
    "        </span>" +
    "      </div>" +
    "    </div>" +
    "  </div>" +
    "</div>";

  var floorHtml =
    '<div class="nx-mp-fp-grid" data-aos="fade-up">' +
    (data.floorPlans || [])
      .map(function (fp) {
        return (
          '<div class="nx-mp-fp-card" onclick="if(window.openLeadModal){window.openLeadModal();}">' +
          '  <div class="nx-mp-fp-stage">' +
          '    <img src="' + fp.image + '" alt="' + fp.alt + '" loading="lazy" />' +
          '    <div class="nx-mp-fp-lock-overlay">' +
          '      <div class="nx-mp-fp-lock-circle"><i class="fa-solid fa-lock"></i></div>' +
          '      <span class="nx-mp-fp-pill">' +
          '        <i class="fa-solid fa-eye"></i>' +
                   fp.ctaText +
          "      </span>" +
          "    </div>" +
          "  </div>" +
          '  <div class="nx-mp-fp-info">' +
          "    <h4>" + fp.type + "</h4>" +
          "    <p>" + fp.size + "</p>" +
          "  </div>" +
          "</div>"
        );
      })
      .join("") +
    "</div>";

  section.id = "masterplan";
  section.className = "nx-masterplan";
  section.innerHTML =
    '<span id="floor-plan" style="position:relative;top:-80px;display:block;height:0;overflow:hidden;"></span>' +
    '<div class="nx-mp-container">' +
    '  <div class="nx-mp-header" data-aos="fade-up">' +
    '    <span class="nx-mp-eyebrow">' + (data.eyebrow || "MASTER PLAN & FLOOR PLANS") + "</span>" +
    '    <h2 class="nx-mp-title">' + (data.title || "Planned Around Light & Views") + "</h2>" +
    "  </div>" +
    '  <div class="nx-mp-tabs-wrap" data-aos="fade-up">' +
    '    <div class="nx-mp-tabs">' +
    '      <button type="button" class="nx-mp-tab active" data-mp-tab="master">' +
    '        <i class="fa-solid fa-map-location-dot" style="font-size:12px;"></i>' +
    "        <span>" + (data.masterTabLabel || "Master Plan") + "</span>" +
    "      </button>" +
    '      <button type="button" class="nx-mp-tab" data-mp-tab="floor">' +
    '        <i class="fa-solid fa-layer-group" style="font-size:12px;"></i>' +
    "        <span>" + (data.floorTabLabel || "Floor Plans") + "</span>" +
    "      </button>" +
    "    </div>" +
    "  </div>" +
    '  <div id="nxMpContent">' + masterHtml + "</div>" +
    "</div>";

  var contentEl = document.getElementById("nxMpContent");
  var tabBtns = section.querySelectorAll(".nx-mp-tab");

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetTab = btn.getAttribute("data-mp-tab");
      if (targetTab === activeTab) return;
      activeTab = targetTab;
      tabBtns.forEach(function (b) {
        if (b.getAttribute("data-mp-tab") === activeTab) b.classList.add("active");
        else b.classList.remove("active");
      });
      if (contentEl) {
        contentEl.innerHTML = activeTab === "master" ? masterHtml : floorHtml;
      }
    });
  });
};

window.renderFloorPlanSection = window.renderMasterPlanSection;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderMasterPlanSection);
} else {
  window.renderMasterPlanSection();
}
