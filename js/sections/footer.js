/**
 * ========================================================
 * FOOTER SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.FOOTER_DATA to update the Footer section!
 */

window.FOOTER_DATA = {
  heading: "ABOUT THE DEVELOPER",
  tagline: "LANDMARK LUXURY RESIDENTIAL DEVELOPMENT — Newtown Action Area II, Kolkata",
  description:
    "With a strong focus on quality, innovation, and thoughtful design, this " +
    (window.PROJECT_NAME || "Aroha by PS Group") +
    ", residential development is envisioned to offer a refined lifestyle with modern amenities, contemporary architecture, and long-term value. Every detail is planned to deliver comfort, convenience, and an elevated living experience.",
  reraLabel: "RERA No :",
  reraNumber: "WBRERA/P/NOR/2026/004939",
  privacyLabel: "Privacy Policy",
  privacyUrl: "privacy-policy.html",
  disclaimerLabel: "Disclaimer:",
  disclaimerText:
    "This is not the official website of the developer. The information depicted herein, including master plans, floor plans, furniture layout, fittings, illustrations, specifications, designs, dimensions, rendered views, colours, amenities and facilities etc., are subject to change without notification as may be required by the relevant authorities or the Developer's architect. This advertisement is an invitation to offer and shall not be construed as an offer or contract. * Prices subject to change without notice. All taxes extra as applicable."
};

(function injectFooterStyles() {
  if (document.getElementById("footer-section-styles")) return;
  var style = document.createElement("style");
  style.id = "footer-section-styles";
  style.textContent = `
    .nx-footer {
      background: #0a0a0a;
      color: #ffffff;
      font-family: 'Poppins', sans-serif;
      padding: 64px 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    @media (min-width: 640px) { .nx-footer { padding: 64px 24px; } }
    @media (min-width: 768px) { .nx-footer { padding: 64px 40px; } }

    .nx-footer-container {
      max-width: 1150px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .nx-footer-heading {
      color: #ffffff !important;
      font-weight: 700;
      font-size: 22px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin: 0 0 8px 0;
    }
    @media (min-width: 640px) { .nx-footer-heading { font-size: 34px; } }
    @media (min-width: 768px) { .nx-footer-heading { font-size: 38px; } }

    .nx-footer-tagline {
      color: var(--theme-hover-text, #fed215);
      font-weight: 600;
      font-size: 12px;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin: 0;
    }
    @media (min-width: 640px) { .nx-footer-tagline { font-size: 13.5px; } }

    .nx-footer-accent {
      width: 48px;
      height: 2.5px;
      background: var(--theme-primary, #f5b800);
      margin: 24px 0;
      border-radius: 9999px;
    }
    .nx-footer-desc {
      color: #a1a1aa;
      font-size: 15px;
      line-height: 1.8;
      max-width: 920px;
      margin: 0 0 40px 0;
      text-align: justify;
    }
    @media (min-width: 640px) {
      .nx-footer-desc { font-size: 16px; text-align: center; }
    }

    .nx-footer-rera {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 8px;
      padding: 12px 24px;
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);
      margin-bottom: 24px;
      transition: border-color 0.2s ease;
    }
    @media (min-width: 640px) { .nx-footer-rera { padding: 12px 32px; } }
    .nx-footer-rera:hover { border-color: rgba(255, 255, 255, 0.3); }
    .nx-footer-rera-lbl {
      color: #a3a3a3;
      font-size: 14px;
      margin-right: 8px;
    }
    @media (min-width: 640px) { .nx-footer-rera-lbl { font-size: 15px; } }
    .nx-footer-rera-val {
      color: #ffffff;
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 0.025em;
    }
    @media (min-width: 640px) { .nx-footer-rera-val { font-size: 15.5px; } }

    .nx-footer-divider {
      width: 100%;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      margin: 32px 0;
    }
    .nx-footer-privacy-row {
      width: 100%;
      display: flex;
      justify-content: flex-end;
      font-size: 13.5px;
      margin-bottom: 16px;
    }
    @media (min-width: 640px) { .nx-footer-privacy-row { font-size: 14px; } }
    .nx-footer-privacy-link {
      color: var(--theme-hover-text, #fed215);
      font-weight: 500;
      text-decoration: none;
      transition: color 0.2s ease;
    }
    .nx-footer-privacy-link:hover { text-decoration: underline; }

    .nx-footer-disclaimer {
      width: 100%;
      text-align: left;
      color: #737373;
      font-size: 12px;
      line-height: 1.75;
      margin: 0;
    }
    .nx-footer-disclaimer strong { color: var(--theme-hover-text, #fed215); }
  `;
  document.head.appendChild(style);
})();

window.renderFooterSection = function () {
  var data = window.FOOTER_DATA;
  if (!data) { var _s = document.querySelector("#footer"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var footerEl = document.querySelector("#footer, footer.project-footer, footer");
  if (!footerEl) return;

  footerEl.id = "footer";
  footerEl.className = "nx-footer project-footer";
  footerEl.innerHTML =
    '<div class="nx-footer-container">' +
    '  <h2 class="nx-footer-heading" data-aos="fade-up">' + (data.heading || "ABOUT THE DEVELOPER") + "</h2>" +
    '  <p class="nx-footer-tagline" data-aos="fade-up" data-aos-delay="50">' + (data.tagline || "") + "</p>" +
    '  <div class="nx-footer-accent"></div>' +
    '  <p class="nx-footer-desc" data-aos="fade-up" data-aos-delay="100">' + (data.description || "") + "</p>" +
    (data.reraNumber
      ? '<div class="nx-footer-rera" data-aos="fade-up" data-aos-delay="150">' +
        '  <span class="nx-footer-rera-lbl">' + (data.reraLabel || "RERA No :") + "</span>" +
        '  <span class="nx-footer-rera-val">' + data.reraNumber + "</span>" +
        "</div>"
      : "") +
    '  <div class="nx-footer-divider"></div>' +
    '  <div class="nx-footer-privacy-row">' +
    '    <a href="' + (data.privacyUrl || "privacy-policy.html") + '" class="nx-footer-privacy-link">' +
           (data.privacyLabel || "Privacy Policy") +
    "    </a>" +
    "  </div>" +
    '  <p class="nx-footer-disclaimer">' +
    "    <strong>" + (data.disclaimerLabel || "Disclaimer:") + "</strong> " + (data.disclaimerText || "") +
    "  </p>" +
    "</div>";
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderFooterSection);
} else {
  window.renderFooterSection();
}
