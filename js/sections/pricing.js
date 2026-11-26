/**
 * ========================================================
 * PRICING SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.PRICING_DATA to update the Pricing section live.
 */

window.PRICING_DATA = {
  eyebrow: "PRICE LIST",
  title: "Configurations & Pricing",
  buttonText: "Get Price List",
  units: [
    {
      type: "3 BHK",
      area: "1,400 - 1,700 SQ.FT.",
      price: "₹ 1.40 Cr* Onwards",
      buttonText: "Get Price List"
    },
    {
      type: "4 BHK",
      area: "1,900 - 2,200 SQ.FT.",
      price: "Price on Request",
      buttonText: "Get Price List"
    }
  ]
};

if (typeof window.openLeadModal !== "function") {
  window.openLeadModal = function () {
    var modalEl = document.getElementById("leadModal");
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  };
}

(function injectPricingStyles() {
  if (document.getElementById("pricing-section-styles")) return;
  var style = document.createElement("style");
  style.id = "pricing-section-styles";
  style.textContent = `
    .nx-pricing {
      width: 100%;
      padding: 40px 0;
      background: #fafafa;
      font-family: 'Poppins', sans-serif;
      overflow: hidden;
    }
    @media (min-width: 768px) { .nx-pricing { padding: 56px 0; } }

    .nx-pricing-container {
      max-width: 1050px;
      margin: 0 auto;
      padding: 0 16px;
    }
    @media (min-width: 640px) { .nx-pricing-container { padding: 0 24px; } }

    .nx-pricing-header {
      text-align: center;
      max-width: 1024px;
      margin: 0 auto 48px;
    }
    .nx-pricing-eyebrow {
      color: var(--theme-primary-dark, var(--theme-primary, #d49500));
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 10px;
      display: block;
    }
    @media (min-width: 640px) { .nx-pricing-eyebrow { font-size: 14px; } }

    .nx-pricing-title {
      color: #111111 !important;
      font-size: 26px;
      font-weight: 700;
      margin: 0;
      line-height: 1.25;
    }
    @media (min-width: 640px) { .nx-pricing-title { font-size: 32px; } }
    @media (min-width: 768px) { .nx-pricing-title { font-size: 38px; white-space: nowrap; } }

    /* Mobile Cards */
    .nx-pricing-mobile {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    @media (min-width: 768px) { .nx-pricing-mobile { display: none; } }

    .nx-pricing-card {
      background: #ffffff;
      border-radius: 20px;
      padding: 24px;
      border: 1px solid color-mix(in srgb, var(--theme-primary, #f5b800) 38%, #ffffff);
      border-top: 4px solid var(--theme-primary, #f5b800);
      box-shadow: 0 8px 30px rgba(245, 184, 0, 0.08);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    @media (min-width: 640px) { .nx-pricing-card { padding: 28px; } }

    .nx-pricing-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-bottom: 16px;
      border-bottom: 1px solid #f1f5f9;
      margin-bottom: 16px;
    }
    .nx-pricing-card-type {
      color: #1a1a1a;
      font-weight: 700;
      font-size: 20px;
      margin: 0;
    }
    @media (min-width: 640px) { .nx-pricing-card-type { font-size: 22px; } }

    .nx-pricing-area-pill {
      background: color-mix(in srgb, var(--theme-primary, #f5b800) 15%, #ffffff);
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      font-size: 12.5px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 9999px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      white-space: nowrap;
    }
    @media (min-width: 640px) { .nx-pricing-area-pill { font-size: 13.5px; } }

    .nx-pricing-est-wrap { margin-bottom: 24px; }
    .nx-pricing-est-lbl {
      font-size: 11.5px;
      color: #6c757d;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      display: block;
      margin-bottom: 4px;
    }
    .nx-pricing-est-val {
      color: #222222;
      font-weight: 700;
      font-size: 24px;
      letter-spacing: -0.025em;
    }

    .nx-pricing-btn-mob {
      width: 100%;
      padding: 14px;
      border-radius: 50px;
      font-weight: 700;
      font-size: 15px;
      background: var(--theme-primary, #f5b800);
      color: #111111;
      border: 2px solid var(--theme-primary, #f5b800);
      box-shadow: 0 6px 20px rgba(245, 184, 0, 0.35);
      transition: all 0.3s ease;
      cursor: pointer;
      font-family: 'Poppins', sans-serif;
    }
    .nx-pricing-btn-mob:hover {
      background: #111111;
      color: var(--theme-hover-text, #fed215);
      border-color: #111111;
    }

    /* Desktop Table */
    .nx-pricing-table-wrap {
      display: none;
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 10px 35px rgba(0, 0, 0, 0.04);
      overflow: hidden;
      border: 1px solid #e5e7eb;
    }
    @media (min-width: 768px) { .nx-pricing-table-wrap { display: block; } }

    .nx-pricing-table {
      width: 100%;
      text-align: center;
      border-collapse: collapse;
      white-space: nowrap;
    }
    .nx-pricing-table thead tr {
      background: #1a1a1a;
      color: #ffffff;
    }
    .nx-pricing-table th {
      padding: 20px 24px;
      font-weight: 700;
      font-size: 13.5px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      border-bottom: 0;
      width: 25%;
    }
    .nx-pricing-table tbody tr {
      border-top: 1px solid #f0f0f0;
      transition: background-color 0.2s ease;
    }
    .nx-pricing-table tbody tr:first-child { border-top: none; }
    .nx-pricing-table tbody tr:hover { background: #fafafa; }
    .nx-pricing-table td { padding: 24px; }
    .nx-pricing-td-type {
      font-weight: 700;
      font-size: 18px;
      color: #1a1a1a;
    }
    .nx-pricing-td-area {
      font-size: 15.5px;
      font-weight: 600;
      color: #495057;
    }
    .nx-pricing-td-price {
      font-weight: 700;
      font-size: 18px;
      color: #222222;
    }

    .nx-pricing-btn-desk {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border-radius: 50px;
      font-weight: 700;
      font-size: 14px;
      background: var(--theme-primary, #f5b800);
      color: #111111;
      border: 2px solid var(--theme-primary, #f5b800);
      box-shadow: 0 4px 16px rgba(245, 184, 0, 0.35);
      transition: all 0.3s ease;
      cursor: pointer;
      font-family: 'Poppins', sans-serif;
    }
    .nx-pricing-btn-desk:hover {
      background: #111111;
      color: var(--theme-hover-text, #fed215);
      border-color: #111111;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(245, 184, 0, 0.45);
    }
  `;
  document.head.appendChild(style);
})();

window.renderPricingSection = function () {
  var data = window.PRICING_DATA;
  if (!data || !data.units) { var _s = document.querySelector("#pricing"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var section = document.querySelector("#pricing");
  if (!section) return;

  var mobileHtml = data.units
    .map(function (unit, idx) {
      var btnLabel = unit.buttonText || data.buttonText || "Get Price List";
      return (
        '<div class="nx-pricing-card" data-aos="fade-up" data-aos-delay="' + (idx * 100) + '">' +
        "  <div>" +
        '    <div class="nx-pricing-card-top">' +
        '      <h3 class="nx-pricing-card-type">' + unit.type + "</h3>" +
        '      <span class="nx-pricing-area-pill">' + unit.area + "</span>" +
        "    </div>" +
        '    <div class="nx-pricing-est-wrap">' +
        '      <span class="nx-pricing-est-lbl">ESTIMATED PRICE</span>' +
        '      <div class="nx-pricing-est-val">' + unit.price + "</div>" +
        "    </div>" +
        "  </div>" +
        '  <button type="button" class="nx-pricing-btn-mob" onclick="if(window.openLeadModal){window.openLeadModal();}">' +
             btnLabel +
        "  </button>" +
        "</div>"
      );
    })
    .join("");

  var rowsHtml = data.units
    .map(function (unit) {
      var btnLabel = unit.buttonText || data.buttonText || "Get Price List";
      return (
        "<tr>" +
        '  <td class="nx-pricing-td-type">' + unit.type + "</td>" +
        '  <td class="nx-pricing-td-area">' + unit.area + "</td>" +
        '  <td class="nx-pricing-td-price">' + unit.price + "</td>" +
        "  <td>" +
        '    <button type="button" class="nx-pricing-btn-desk" onclick="if(window.openLeadModal){window.openLeadModal();}">' +
               btnLabel +
        "    </button>" +
        "  </td>" +
        "</tr>"
      );
    })
    .join("");

  section.className = "nx-pricing";
  section.innerHTML =
    '<div class="nx-pricing-container">' +
    '  <div class="nx-pricing-header" data-aos="fade-up">' +
    '    <span class="nx-pricing-eyebrow">' + (data.eyebrow || "PRICE LIST") + "</span>" +
    '    <h2 class="nx-pricing-title">' + (data.title || "Configurations & Pricing") + "</h2>" +
    "  </div>" +
    '  <div class="nx-pricing-mobile">' + mobileHtml + "</div>" +
    '  <div class="nx-pricing-table-wrap" data-aos="fade-up">' +
    '    <table class="nx-pricing-table">' +
    "      <thead>" +
    "        <tr>" +
    "          <th>UNIT TYPE</th>" +
    "          <th>SIZE</th>" +
    "          <th>ESTIMATED PRICE</th>" +
    "          <th>ACTION</th>" +
    "        </tr>" +
    "      </thead>" +
    "      <tbody>" + rowsHtml + "</tbody>" +
    "    </table>" +
    "  </div>" +
    "</div>";
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderPricingSection);
} else {
  window.renderPricingSection();
}
