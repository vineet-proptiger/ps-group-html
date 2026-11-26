/**
 * ========================================================
 * HERO SECTION CONFIGURATION & DATA
 * ========================================================
 * Edit window.HERO_DATA to update the Hero section live.
 */

window.HERO_DATA = {
  projectName: "Aroha by PS Group ",
  location: "Newtown Action Area II, Kolkata",

  slides: [
    { id: 1, name: "Elevation", shortName: "Elevation", img: "images/hero/banner1.webp" },
    { id: 2, name: "Swimming Pool", shortName: "Swimming Pool", img: "images/hero/banner2.webp" },
    { id: 3, name: "Landscape", shortName: "Landscape", img: "images/hero/banner3.webp" },
    { id: 4, name: "Kids Play Area", shortName: "Kids Play Area", img: "images/hero/banner4.webp" }
  ],

  badges: [
    { icon: "fa-solid fa-tree", value: "22 acres", label: "Land Parcel" },
    { icon: "fa-solid fa-building", value: "12 towers", label: "Total Towers" },
    { icon: "fa-solid fa-layer-group", value: "G+29/30", label: "Total Floors" }
  ],

  specs: {
    priceLabel: "Price",
    priceValue: "₹ 1.40 Cr* Onwards",
    typologyLabel: "Typology",
    typologyValue: "3 & 4 BHK",
    statusLabel: "Status",
    statusValue: "New Launch"
  },

  form: {
    title: "Get Instant Cost Sheet & Plans",
    subtitle: "Delivered on WhatsApp & Email in 60s",
    formName: (window.PROJECT_NAME || "Aroha by PS Group") + " Hero Form",
    btnText: "Submit",
    consentText: "I agree to receive updates as per the",
    privacyLabel: "privacy policy",
    privacyUrl: "privacy-policy.html",
    vipText: "Book VIP Visit",
    callText: "Call Sales Desk"
  }
};

if (typeof window.openLeadModal !== "function") {
  window.openLeadModal = function () {
    var modalEl = document.getElementById("leadModal");
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  };
}

(function injectHeroStyles() {
  if (document.getElementById("hero-section-styles")) return;
  var style = document.createElement("style");
  style.id = "hero-section-styles";
  style.textContent = `
    .nx-hero {
      position: relative;
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%);
      color: #111827;
      overflow: hidden;
      font-family: 'Poppins', sans-serif;
      padding: 82px 0 32px;
      margin: 0;
      min-height: auto;
      height: auto;
      display: block;
    }
    @media (min-width: 640px) { .nx-hero { padding: 88px 0 40px; } }
    @media (min-width: 1024px) { .nx-hero { padding: 98px 0 48px; } }

    .nx-hero-container {
      max-width: 1380px;
      margin: 0 auto;
      padding: 0 16px;
    }
    @media (min-width: 640px) { .nx-hero-container { padding: 0 24px; } }

    .nx-hero-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      align-items: start;
    }
    @media (min-width: 640px) { .nx-hero-grid { gap: 32px; } }
    @media (min-width: 1024px) {
      .nx-hero-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 40px;
      }
      .nx-hero-left { grid-column: span 7 / span 7; }
      .nx-hero-right { grid-column: span 5 / span 5; margin-top: 0 !important; }
    }

    .nx-hero-left, .nx-hero-right {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .nx-hero-right { margin-top: 8px; }

    .nx-hero-header { margin-bottom: 12px; }
    @media (min-width: 640px) { .nx-hero-header { margin-bottom: 16px; } }

    .nx-hero-title {
      color: #111827 !important;
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.08;
      font-size: 22px;
      margin: 0 0 6px 0;
    }
    @media (min-width: 400px) { .nx-hero-title { font-size: 26px; } }
    @media (min-width: 640px) { .nx-hero-title { font-size: 30px; } }
    @media (min-width: 768px) { .nx-hero-title { font-size: 36px; } }

    .nx-hero-loc {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #374151;
      font-weight: 500;
    }
    @media (min-width: 640px) { .nx-hero-loc { font-size: 13.5px; } }
    .nx-hero-loc i { color: var(--theme-hover-text, #fed215); font-size: 11px; }

    .nx-hero-carousel {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.15);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
      background: #000000;
    }
    @media (min-width: 640px) { .nx-hero-carousel { border-radius: 16px; } }

    .nx-hero-track {
      display: flex;
      width: 100%;
      will-change: transform;
    }
    .nx-hero-track.is-transitioning {
      transition: transform 700ms cubic-bezier(0.4, 0, 0.2, 1);
    }
    .nx-hero-slide {
      position: relative;
      width: 100%;
      flex-shrink: 0;
      height: 220px;
    }
    @media (min-width: 400px) { .nx-hero-slide { height: 250px; } }
    @media (min-width: 640px) { .nx-hero-slide { height: 310px; } }
    @media (min-width: 768px) { .nx-hero-slide { height: 350px; } }
    @media (min-width: 1024px) { .nx-hero-slide { height: 370px; } }

    .nx-hero-slide img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .nx-hero-tabs {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin-top: 12px;
    }
    @media (min-width: 640px) {
      .nx-hero-tabs {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
      }
    }
    .nx-hero-tab {
      padding: 8px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      transition: all 0.2s ease;
      cursor: pointer;
      text-align: center;
      border: 1px solid #e5e7eb;
      background: #ffffff;
      color: #4b5563;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-family: 'Poppins', sans-serif;
    }
    @media (min-width: 640px) { .nx-hero-tab { padding: 10px 8px; font-size: 13px; } }
    .nx-hero-tab:hover { background: #f9fafb; color: #111827; }
    .nx-hero-tab.active {
      background: var(--theme-primary, #f5b800);
      color: #111111;
      font-weight: 700;
      border-color: var(--theme-primary, #f5b800);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
    }

    .nx-hero-badges {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
    }
    @media (min-width: 640px) { .nx-hero-badges { gap: 12px; } }

    .nx-hero-badge {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .nx-hero-badge:nth-child(2) {
      border-left: 1px solid #e5e7eb;
      border-right: 1px solid #e5e7eb;
    }
    .nx-hero-badge-icon {
      width: 36px;
      height: 36px;
      border-radius: 9999px;
      border: 1px solid var(--theme-primary, #f5b800);
      background: color-mix(in srgb, var(--theme-primary, #f5b800) 12%, #ffffff);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      font-size: 13px;
      margin-bottom: 6px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s ease;
    }
    @media (min-width: 640px) {
      .nx-hero-badge-icon { width: 40px; height: 40px; font-size: 15px; }
    }
    .nx-hero-badge:hover .nx-hero-badge-icon { transform: scale(1.1); }
    .nx-hero-badge-val {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.025em;
      color: #111827;
    }
    @media (min-width: 640px) { .nx-hero-badge-val { font-size: 14px; } }
    .nx-hero-badge-lbl {
      font-size: 9px;
      text-transform: uppercase;
      color: #6b7280;
      font-weight: 600;
    }
    @media (min-width: 640px) { .nx-hero-badge-lbl { font-size: 10px; } }

    .nx-specs-strip {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 8px;
      padding: 10px;
      margin-bottom: 20px;
      border-radius: 16px;
      background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
      border: 1px solid #000000;
      width: 100%;
    }
    @media (min-width: 640px) {
      .nx-specs-strip { padding: 16px; gap: 16px; }
    }
    @media (min-width: 1024px) { .nx-specs-strip { gap: 20px; } }

    .nx-spec-item { flex-shrink: 0; }
    .nx-spec-divider {
      border-left: 1px solid #e5e7eb;
      padding-left: 12px;
    }
    @media (min-width: 640px) { .nx-spec-divider { padding-left: 20px; } }
    @media (min-width: 1024px) { .nx-spec-divider { padding-left: 24px; } }

    .nx-spec-lbl {
      color: #6b7280;
      font-weight: 700;
      letter-spacing: 0.05em;
      font-size: 10px;
      text-transform: uppercase;
      display: block;
      margin-bottom: 4px;
    }
    @media (min-width: 640px) { .nx-spec-lbl { font-size: 11px; } }

    .nx-spec-price-wrap { display: flex; align-items: center; gap: 6px; }
    .nx-ping-dot {
      position: relative;
      display: flex;
      width: 8px;
      height: 8px;
    }
    .nx-ping-ring {
      position: absolute;
      inset: 0;
      border-radius: 9999px;
      background: var(--theme-hover-text, #fed215);
      opacity: 0.75;
      animation: nxPing 1.4s cubic-bezier(0, 0, 0.2, 1) infinite;
    }
    .nx-ping-core {
      position: relative;
      display: inline-flex;
      border-radius: 9999px;
      width: 8px;
      height: 8px;
      background: var(--theme-hover-text, #fed215);
    }
    @keyframes nxPing {
      75%, 100% { transform: scale(2); opacity: 0; }
    }
    .nx-spec-price {
      color: #111827;
      font-weight: 700;
      font-size: 15.5px;
      white-space: nowrap;
      letter-spacing: -0.025em;
    }
    @media (min-width: 640px) { .nx-spec-price { font-size: 20px; } }

    .nx-spec-val {
      color: #111827;
      font-weight: 700;
      font-size: 13px;
      white-space: nowrap;
    }
    @media (min-width: 640px) { .nx-spec-val { font-size: 15px; } }
    .nx-spec-val.is-status { color: #059669; }

    .nx-form-card {
      background: #ffffff;
      border: 1px solid #000000;
      border-top: 4px solid var(--theme-primary, #f5b800);
      border-radius: 16px;
      padding: 16px;
      position: relative;
      overflow: hidden;
    }
    @media (min-width: 640px) { .nx-form-card { border-radius: 24px; padding: 24px; } }
    @media (min-width: 1024px) { .nx-form-card { padding: 32px; } }

    .nx-form-head { text-align: center; margin-bottom: 16px; }
    @media (min-width: 640px) { .nx-form-head { margin-bottom: 20px; } }
    .nx-form-head h3 {
      font-size: 18px;
      font-weight: 700;
      color: #111827 !important;
      letter-spacing: -0.025em;
      margin: 0;
    }
    @media (min-width: 400px) { .nx-form-head h3 { font-size: 20px; } }
    @media (min-width: 640px) { .nx-form-head h3 { font-size: 24px; } }
    .nx-form-head p {
      font-size: 11px;
      color: #4b5563;
      margin: 4px 0 0;
      font-weight: 400;
    }
    @media (min-width: 640px) { .nx-form-head p { font-size: 12px; } }

    .nx-form-card .rs-lead-form {
      display: flex;
      flex-direction: column;
      width: 100%;
      max-width: 100%;
      background: transparent;
      padding: 0;
      margin: 0;
      box-shadow: none;
    }
    .nx-form-card .lead-form-input {
      width: 100%;
      padding: 12px 14px;
      margin-bottom: 12px;
      border: 1px solid #d1d5db;
      border-radius: 10px;
      font-size: 14px;
      color: #111827;
      background: #f9fafb;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      font-family: 'Poppins', sans-serif;
    }
    .nx-form-card .lead-form-input:focus {
      border-color: var(--theme-primary, #f5b800);
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(245, 184, 0, 0.2);
    }
    .nx-form-card .lead-form-btn {
      width: 100%;
      padding: 13px 20px;
      background: var(--theme-primary, #f5b800);
      color: #111111;
      border: 2px solid var(--theme-primary, #f5b800);
      border-radius: 50px;
      font-weight: 700;
      font-size: 15px;
      cursor: pointer;
      transition: all 0.25s ease;
      box-shadow: 0 6px 18px rgba(245, 184, 0, 0.35);
      font-family: 'Poppins', sans-serif;
      margin-top: 4px;
    }
    .nx-form-card .lead-form-btn:hover {
      background: #111111;
      color: var(--theme-hover-text, #fed215);
      border-color: #111111;
    }
    .nx-consent-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-top: 14px;
      margin-bottom: 6px;
    }
    .nx-consent-row input[type="checkbox"] {
      margin-top: 3px;
      flex-shrink: 0;
      cursor: pointer;
      accent-color: var(--theme-primary, #f5b800);
      width: 16px;
      height: 16px;
    }
    .nx-consent-row label {
      cursor: pointer;
      color: #4b5563;
      font-size: 11.5px;
      line-height: 1.55;
      font-family: 'Poppins', sans-serif;
    }
    .nx-consent-row a {
      color: #111827;
      font-weight: 700;
      text-decoration: underline;
    }

    .nx-instant-actions {
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.5px;
    }
    @media (min-width: 640px) { .nx-instant-actions { font-size: 12px; } }
    .nx-vip-btn {
      color: var(--theme-primary-dark, var(--theme-primary, #b87e00));
      background: transparent;
      border: none;
      padding: 0;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
      cursor: pointer;
      font-family: 'Poppins', sans-serif;
      font-size: inherit;
    }
    .nx-vip-btn:hover { text-decoration: underline; }
    .nx-call-desk {
      color: #059669;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
    }
    .nx-call-desk:hover { text-decoration: underline; }
  `;
  document.head.appendChild(style);
})();

window.renderHeroSection = function () {
  var data = window.HERO_DATA;
  if (!data) { var _s = document.querySelector("#home"); if (_s) { _s.innerHTML = ""; _s.style.display = "none"; } return; }

  var heroSection = document.querySelector("#home, section.hero, .hero-section, .nx-hero");
  if (!heroSection) return;

  var projectName = data.projectName || window.PROJECT_NAME || "Aroha by PS Group";
  var callNo = String(window.CALL_NO || "919718344024").replace(/^\+/, "");
  var slides = data.slides || [];
  if (slides.length === 0) return;

  var extendedSlides = [slides[slides.length - 1]].concat(slides, [slides[0]]);

  var slidesHtml = extendedSlides
    .map(function (slide) {
      return (
        '<div class="nx-hero-slide">' +
        '<img src="' + slide.img + '" alt="' + slide.name + '" />' +
        "</div>"
      );
    })
    .join("");

  var tabsHtml = slides
    .map(function (slide, idx) {
      var activeClass = idx === 0 ? " active" : "";
      return (
        '<button type="button" class="nx-hero-tab' + activeClass + '" data-slide-idx="' + idx + '">' +
        "<span>" + slide.name + "</span>" +
        "</button>"
      );
    })
    .join("");

  var badgesHtml = (data.badges || [])
    .map(function (b) {
      return (
        '<div class="nx-hero-badge">' +
        '<div class="nx-hero-badge-icon"><i class="' + b.icon + '"></i></div>' +
        '<span class="nx-hero-badge-val">' + b.value + "</span>" +
        '<span class="nx-hero-badge-lbl">' + b.label + "</span>" +
        "</div>"
      );
    })
    .join("");

  var formCfg = data.form || {};
  var formName = formCfg.formName || projectName + " Hero Form";

  heroSection.id = "home";
  heroSection.className = "nx-hero hero-section";
  heroSection.innerHTML =
    '<div class="nx-hero-container">' +
    '  <div class="nx-hero-grid">' +
    '    <div class="nx-hero-left">' +
    '      <div class="nx-hero-header">' +
    '        <h1 class="nx-hero-title">' + projectName + "</h1>" +
    '        <div class="nx-hero-loc">' +
    '          <i class="fas fa-location-dot"></i>' +
    "          <span>" + (data.location || "") + "</span>" +
    "        </div>" +
    "      </div>" +
    '      <div class="nx-hero-carousel">' +
    '        <div class="nx-hero-track is-transitioning" id="nxHeroTrack" style="transform: translateX(-100%);">' +
               slidesHtml +
    "        </div>" +
    "      </div>" +
    '      <div class="nx-hero-tabs" id="nxHeroTabs">' +
             tabsHtml +
    "      </div>" +
    '      <div class="nx-hero-badges">' +
             badgesHtml +
    "      </div>" +
    "    </div>" +
    '    <div class="nx-hero-right">' +
    '      <div class="nx-specs-strip">' +
    '        <div class="nx-spec-item">' +
    '          <span class="nx-spec-lbl">' + (data.specs ? data.specs.priceLabel : "Price") + "</span>" +
    '          <div class="nx-spec-price-wrap">' +
    '            <span class="nx-ping-dot"><span class="nx-ping-ring"></span><span class="nx-ping-core"></span></span>' +
    '            <strong class="nx-spec-price blink-price">' + (data.specs ? data.specs.priceValue : "") + "</strong>" +
    "          </div>" +
    "        </div>" +
    '        <div class="nx-spec-item nx-spec-divider">' +
    '          <span class="nx-spec-lbl">' + (data.specs ? data.specs.typologyLabel : "Typology") + "</span>" +
    '          <strong class="nx-spec-val">' + (data.specs ? data.specs.typologyValue : "") + "</strong>" +
    "        </div>" +
    '        <div class="nx-spec-item nx-spec-divider">' +
    '          <span class="nx-spec-lbl">' + (data.specs ? data.specs.statusLabel : "Status") + "</span>" +
    '          <strong class="nx-spec-val is-status">' + (data.specs ? data.specs.statusValue : "") + "</strong>" +
    "        </div>" +
    "      </div>" +
    '      <div class="nx-form-card">' +
    '        <div class="nx-form-head">' +
    "          <h3>" + (formCfg.title || "Get Instant Cost Sheet & Plans") + "</h3>" +
    "          <p>" + (formCfg.subtitle || "Delivered on WhatsApp & Email in 60s") + "</p>" +
    "        </div>" +
    '        <form class="rs-lead-form" onsubmit="return window.RSLeadSubmit ? window.RSLeadSubmit(this, event) : false;">' +
    '          <input type="hidden" name="form_name" value="' + formName + '" />' +
    '          <input type="text" name="website" style="display:none !important" tabindex="-1" autocomplete="off" />' +
    '          <input type="hidden" name="utm_source" />' +
    '          <input type="hidden" name="utm_medium" />' +
    '          <input type="hidden" name="utm_campaign" />' +
    '          <input type="hidden" name="utm_term" />' +
    '          <input type="hidden" name="utm_content" />' +
    '          <input type="hidden" name="utm_assetgroupid" />' +
    '          <input type="hidden" name="campaign_name" />' +
    '          <input type="hidden" name="campaign_type" />' +
    '          <input type="hidden" name="asset_group" />' +
    '          <input type="hidden" name="content_name" />' +
    '          <input type="hidden" name="adgroup_name" />' +
    '          <input type="hidden" name="gclid" />' +
    '          <input type="hidden" name="gbraid" />' +
    '          <input type="hidden" name="wbraid" />' +
    '          <input type="hidden" name="fbclid" />' +
    '          <input type="hidden" name="device" />' +
    '          <input type="hidden" name="referrer" />' +
    '          <input type="hidden" name="landing_page" />' +
    '          <input type="hidden" name="Ipaddress" />' +
    '          <input type="hidden" name="projectId" />' +
    '          <input type="hidden" name="projectName" />' +
    '          <input type="hidden" name="sheet_name" />' +
    '          <input type="hidden" name="secret" />' +
    '          <input type="hidden" name="city" />' +
    '          <input type="text" name="fullname" required placeholder="Full Name*" class="lead-form-input" />' +
    '          <input type="email" name="email" placeholder="Enter your email (Optional)" class="lead-form-input" />' +
    '          <input type="tel" name="phone" required placeholder="Phone Number*" maxlength="10" inputmode="numeric" class="lead-form-input" />' +
    '          <div data-form-message></div>' +
    '          <button type="submit" class="lead-form-btn">' + (formCfg.btnText || "Submit") + "</button>" +
    '          <div class="nx-consent-row">' +
    '            <input type="checkbox" id="heroConsentCheck" required checked />' +
    '            <label for="heroConsentCheck">' +
                 (formCfg.consentText || "I agree to receive updates as per the") +
    '              <a href="' + (formCfg.privacyUrl || "privacy-policy.html") + '" target="_blank">' + (formCfg.privacyLabel || "privacy policy") + "</a>" +
    "            </label>" +
    "          </div>" +
    "        </form>" +
    '        <div class="nx-instant-actions">' +
    '          <button type="button" class="nx-vip-btn" onclick="if(window.openLeadModal){window.openLeadModal();}">' +
    '            <i class="fas fa-calendar-check" style="font-size:11px;"></i>' +
    "            <span>" + (formCfg.vipText || "Book VIP Visit") + "</span>" +
    "          </button>" +
    '          <a href="tel:+' + callNo + '" class="nx-call-desk call-link">' +
    '            <i class="fas fa-phone" style="font-size:11px;"></i>' +
    "            <span>" + (formCfg.callText || "Call Sales Desk") + "</span>" +
    "          </a>" +
    "        </div>" +
    "      </div>" +
    "    </div>" +
    "  </div>" +
    "</div>";

  // Infinite circular carousel controller
  var track = document.getElementById("nxHeroTrack");
  var tabButtons = heroSection.querySelectorAll("#nxHeroTabs .nx-hero-tab");
  var currentIndex = 1;
  var totalReal = slides.length;
  var totalExt = extendedSlides.length;

  function updateCarousel(withTransition) {
    if (!track) return;
    if (withTransition) {
      track.classList.add("is-transitioning");
    } else {
      track.classList.remove("is-transitioning");
    }
    track.style.transform = "translateX(-" + currentIndex * 100 + "%)";
    var activeIdx = ((currentIndex - 1) % totalReal + totalReal) % totalReal;
    tabButtons.forEach(function (btn, idx) {
      if (idx === activeIdx) btn.classList.add("active");
      else btn.classList.remove("active");
    });
  }

  if (track) {
    track.addEventListener("transitionend", function () {
      if (currentIndex >= totalExt - 1) {
        currentIndex = 1;
        updateCarousel(false);
        setTimeout(function () {
          track.classList.add("is-transitioning");
        }, 50);
      } else if (currentIndex <= 0) {
        currentIndex = totalExt - 2;
        updateCarousel(false);
        setTimeout(function () {
          track.classList.add("is-transitioning");
        }, 50);
      }
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-slide-idx"), 10);
      currentIndex = idx + 1;
      updateCarousel(true);
    });
  });

  if (window.heroSliderInterval) {
    clearInterval(window.heroSliderInterval);
  }
  if (totalReal > 1) {
    window.heroSliderInterval = setInterval(function () {
      currentIndex += 1;
      updateCarousel(true);
    }, 3800);
  }

  if (typeof window.autoPopulateTrackingForms === "function") {
    window.autoPopulateTrackingForms();
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderHeroSection);
} else {
  window.renderHeroSection();
}
