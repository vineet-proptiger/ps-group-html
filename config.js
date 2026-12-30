
// ===============================================================
// 1. MASTER THEME COLORS (1 place se poore project ke colors change karein)
// ===============================================================
window.THEME_COLORS = {
  primary: "#f5ac00",      // Golden Yellow Primary / Accent Color
  hover: "#111111",        // Dark Button Hover Color
  btnText: "#111111",      // Dark Button & Badge Text Color
  hoverText: "#fed215",    // Golden Hover Text Color
  mainHeading: "#111111",  // Main Headings Color
  subHeading: "#6c757d",   // Subheadings & Location Color
  heading: "#222222",      // Card Titles, Form Labels & Subtitles
  text: "#444444"          // Body Content & Paragraph Text Color
};

// ===============================================================
// 2. Backend API & Google Sheet Settings
// ===============================================================
window.PROJECT_ID = "3528446";
window.PROJECT_NAME = "Aroha by PS Group";
window.CITY_ID = "1";
window.CITY_DISPLAY = "Kolkata";
window.CITY_SLUG = "kolkata";
window.SHEET_NAME = "Kolkata";
window.SECRET_KEY = "6c7f9ad8b2a1e0f4d5a8c0b9f6e2a4d190";

window.SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbw2MGrCI0lVGZZD049RrqM52ubNIHHZLzuk7mIg9KMVacJREV9sw05jnPMvT5OeNtWt/exec";
window.PROPTIGER_URL = "https://www.proptiger.com/data/v1/entity/enquiry";

// ===============================================================
// 3. Domain & URLs (Change only DOMAIN_NAME - automatically applies everywhere)
// ===============================================================
window.DOMAIN_NAME = "https://psgroupprojectsnewtown.com/";
window.SITE_URL = window.DOMAIN_NAME;
window.BASE_URL = window.DOMAIN_NAME.replace(/\/+$/, "");

// ===============================================================
// 4. Logo Image
// ===============================================================
window.LOGO_IMAGE = "images/logo/logo1.webp";
window.PARTNER_LOGO_IMAGE = "images/logo/logo2.webp";

// ===============================================================
// 5. Calling & WhatsApp Details
// ===============================================================
window.CALL_NO = "919337712053";
window.CALL_DISPLAY = "+91 9337712053";
window.WHATSAPP_NO = "919337712053";
window.WHATSAPP_URL = "https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi I am interested in " + window.PROJECT_NAME);
window._cLink = window.WHATSAPP_URL;

// ===============================================================
// 6. Google Tag Manager (GTM)
// ===============================================================
window.GTM_ID = "GTM-575H8R87";   

// ===============================================================
// 7. Global Navigation & Buttons (Navbar, Sticky Bar, Floating Tab, Modal)
// ===============================================================
window.NAV_LINKS = [
  { label: "OVERVIEW", href: "#overview" },
  { label: "HIGHLIGHTS", href: "#highlights" },
  { label: "GALLERY", href: "#gallery" },
  { label: "PRICE LIST", href: "#pricing" },
  { label: "AMENITIES", href: "#amenities" },
  { label: "MASTER & FLOOR PLAN", href: "#masterplan" }
];

window.GLOBAL_BUTTONS = {
  navCta: "Book Site Visit",
  floatingEnquire: "ENQUIRE NOW",
  modalHeading: "ENQUIRE NOW",
  modalSubmit: "SUBMIT",
  mobileCall: "Call Us",
  mobileEnquire: "ENQUIRE",
  mobileWhatsApp: "WhatsApp"
};



/* ===============================================================
   SYSTEM ENGINES & FUNCTIONS (DO NOT EDIT BELOW THIS LINE)
   ---------------------------------------------------------------
   All automation, theme applying & form binding runs automatically.
=============================================================== */

// A. Dynamic Brand Name Extractor Engine
window.getDomainBrand = function (domainInput) {
  var defaultFallback = "";
  if (window.PROJECT_SLUG) {
    defaultFallback = window.PROJECT_SLUG.toLowerCase().replace(/[^a-z0-9_-]/g, "");
  } else if (window.PROJECT_NAME) {
    defaultFallback = window.PROJECT_NAME.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  }

  var raw = domainInput ? domainInput : (window.DOMAIN_NAME ? window.DOMAIN_NAME : (typeof window !== "undefined" && window.location ? window.location.hostname : ""));
  if (!raw) {
    return defaultFallback;
  } 
  var str = raw.replace(/^(?:https?:)?\/\//i, "");
  str = str.split("/")[0].split("?")[0].split("#")[0].split(":")[0].trim().toLowerCase();
  str = str.replace(/^(?:www|m|lp)\./i, "");

  var isLocal = false;
  if (str === "localhost") {
    isLocal = true;
  } else if (/^[0-9.]+$/.test(str)) {
    isLocal = true;
  }

  if (isLocal) {
    if (window.DOMAIN_NAME) {
      if (window.DOMAIN_NAME.indexOf("localhost") === -1 && window.DOMAIN_NAME.indexOf("127.0.0.1") === -1) {
        return window.getDomainBrand(window.DOMAIN_NAME);
      }
    }
    return defaultFallback;
  }

  var parts = str.split(".");
  if (parts.length >= 2) {
    return parts[0];
  }
  return str ? str : defaultFallback;
};
window.DOMAIN_BRAND = window.getDomainBrand();

// B. Apply Theme Colors Engine
window.applyThemeColors = function () {
  const c = window.THEME_COLORS;
  if (!c) return;

  const primary = c.primary ? c.primary : "#f5b800";
  const hover = c.hover ? c.hover : "#111111";
  const btnText = c.btnText ? c.btnText : "#111111";
  const hoverText = c.hoverText ? c.hoverText : "#fed215";
  const mainHeading = c.mainHeading ? c.mainHeading : (c.heading ? c.heading : "#111111");
  const subHeading = c.subHeading ? c.subHeading : "#6c757d";
  const heading = c.heading ? c.heading : "#222222";
  const text = c.text ? c.text : "#444444";

  // 1. Set CSS root variables
  const root = document.documentElement;
  if (root && root.style) {
    root.style.setProperty("--color-gold", primary);
    root.style.setProperty("--color-gold-light", hoverText);
    root.style.setProperty("--color-gold-dark", primary);
    root.style.setProperty("--color-primary", primary);
    root.style.setProperty("--color-primary-dark", primary);
    root.style.setProperty("--theme-primary", primary);
    root.style.setProperty("--theme-primary-dark", primary);
    root.style.setProperty("--theme-hover", hover);
    root.style.setProperty("--theme-btn-text", btnText);
    root.style.setProperty("--theme-hover-text", hoverText);
    root.style.setProperty("--theme-main-heading", mainHeading);
    root.style.setProperty("--theme-sub-heading", subHeading);
    root.style.setProperty("--theme-heading", heading);
    root.style.setProperty("--theme-text", text);
    root.style.setProperty("--pp-gold", primary);
    root.style.setProperty("--pp-gold-light", hoverText);
    root.style.setProperty("--pp-gold-dark", primary);

    root.style.setProperty("--gold", primary);
    root.style.setProperty("--green", primary);
    root.style.setProperty("--brand-purple", primary);
    root.style.setProperty("--birla-blue", primary);
    root.style.setProperty("--blue", heading);
  }

  // 2. Inject or update dynamic stylesheet
  let styleEl = document.getElementById("dynamicThemeStyle");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamicThemeStyle";
  }
  if (document.head) {
    document.head.appendChild(styleEl);
  } else if (document.documentElement) {
    document.documentElement.appendChild(styleEl);
  }

  styleEl.textContent = `
    :root {
      --color-gold: ${primary} !important;
      --color-gold-light: ${hoverText} !important;
      --color-gold-dark: ${primary} !important;
      --color-primary: ${primary} !important;
      --color-primary-dark: ${primary} !important;
      --theme-primary: ${primary} !important;
      --theme-primary-dark: ${primary} !important;
      --theme-hover: ${hover} !important;
      --theme-btn-text: ${btnText} !important;
      --theme-hover-text: ${hoverText} !important;
      --theme-main-heading: ${mainHeading} !important;
      --theme-sub-heading: ${subHeading} !important;
      --theme-heading: ${heading} !important;
      --theme-text: ${text} !important;
      --pp-gold: ${primary} !important;
      --pp-gold-light: ${hoverText} !important;
      --pp-gold-dark: ${primary} !important;
      --gold: ${primary} !important;
      --green: ${primary} !important;
      --brand-purple: ${primary} !important;
      --birla-blue: ${primary} !important;
      --blue: ${heading} !important;
    }

    /* Main Headings & Subheadings */
    .mobile-hero-title,
    .section-title,
    .nx-hero-title,
    .nx-ov-title,
    .nx-hl-title,
    .nx-gal-title,
    .nx-pr-title,
    .nx-am-title,
    .nx-mp-title {
      color: ${mainHeading} !important;
    }

    .mobile-hero-location,
    .nx-hero-location {
      color: ${subHeading} !important;
    }

    /* Primary Brand Backgrounds & Button Text */
    .navbar-cta-btn,
    .btn-floating-tab,
    .sticky-bottom-bar .sticky-bar-enquire,
    .nx-modal-submit-btn,
    .nx-lead-btn,
    .nx-pricing-btn,
    .nx-hero-tab.is-active,
    .nx-mp-tab.is-active {
      background: ${primary} !important;
      border-color: ${primary} !important;
      color: ${btnText} !important;
    }

    .navbar-cta-btn:hover,
    .btn-floating-tab:hover,
    .nx-modal-submit-btn:hover,
    .nx-lead-btn:hover,
    .nx-pricing-btn:hover {
      background: ${hover} !important;
      border-color: ${hover} !important;
      color: ${hoverText} !important;
    }

    /* Primary Brand Backgrounds */
    .top-cta-bar,
    .btn-brochure,
    .hero-bar-btn,
    .pricing-head,
    .highlight-ribbon-circle,
    .theme-accent-line {
      background-color: ${primary};
    }

    .orbit-btn,
    .btn-primary,
    .rs-lead-form .btn-primary,
    .plan-btn {
      background: ${primary};
      border-color: ${primary};
      color: ${btnText};
    }

    .orbit-btn *,
    .btn-primary *,
    .rs-lead-form .btn-primary *,
    .plan-btn *,
    .hero-bar-btn,
    .hero-bar-btn *,
    .btn-brochure,
    .btn-brochure * {
      color: ${btnText};
    }

    /* Accent Borders & Hover Highlights */
    .highlight-ribbon-card {
      border-left-color: ${primary};
    }
    .highlight-ribbon-card:hover {
      border-color: ${primary};
    }
    .highlight-ribbon-card:hover .highlight-ribbon-text,
    .circuit-btn:hover .circuit-title {
      color: ${primary};
    }

    /* Button Hover States */
    .orbit-btn:not(.whatsapp):not(.btn-success):hover,
    .btn-primary:not(.whatsapp):not(.btn-success):hover,
    .hero-bar-btn:hover,
    .btn-brochure:hover,
    .plan-btn:hover,
    .rs-lead-form .btn-primary:hover {
      background: ${hover};
      border-color: ${hover};
      color: ${hoverText};
    }

    .orbit-btn:not(.whatsapp):not(.btn-success):hover *,
    .btn-primary:not(.whatsapp):not(.btn-success):hover *,
    .hero-bar-btn:hover *,
    .btn-brochure:hover *,
    .plan-btn:hover *,
    .rs-lead-form .btn-primary:hover * {
      color: ${hoverText};
    }
  `;
};

// Run immediately
if (typeof window.applyThemeColors === "function") {
  window.applyThemeColors();
}

// B. Auto-bind Call, WhatsApp, RERA & Global Buttons across UI
window.applyProjectConfig = function () {
  // Apply master theme colors
  if (typeof window.applyThemeColors === "function") {
    window.applyThemeColors();
  }

  // Update WhatsApp links
  const waUrl = "https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi I am interested in " + window.PROJECT_NAME);
  const waBtns = document.querySelectorAll(
    "#mobile-whatsapp, .whatsapp-link, a[href*='wa.me']"
  );
  waBtns.forEach((btn) => {
    btn.href = waUrl;
  });

  // Update Calling links
  const callTel = "tel:+" + String(window.CALL_NO).replace(/^\+/, "");
  const callBtns = document.querySelectorAll(
    "#mobile-call, .call-link, a[href^='tel:']"
  );
  callBtns.forEach((btn) => {
    btn.href = callTel;
  });

  // Update Call display text
  const callDisplays = document.querySelectorAll(
    ".call-display, .header-phone-display"
  );
  callDisplays.forEach((el) => {
    if (window.CALL_DISPLAY) el.textContent = window.CALL_DISPLAY;
  });

  // Update Project Name across UI
  if (window.PROJECT_NAME) {
    const nameEls = document.querySelectorAll(".project-name");
    nameEls.forEach((el) => {
      el.textContent = window.PROJECT_NAME;
    });
  }

  // Update Logo across UI (Header, Lead Modal, Privacy Policy)
  if (window.LOGO_IMAGE) {
    const logoEls = document.querySelectorAll(".header-logo, .header-wrap img, #leadModal .logo img, .pp-nav-logo");
    logoEls.forEach((img) => {
      img.src = window.LOGO_IMAGE;
    });
  }
  if (window.PARTNER_LOGO_IMAGE) {
    const partnerLogoEls = document.querySelectorAll(".partner-logo, .pp-partner-logo");
    partnerLogoEls.forEach((img) => {
      img.src = window.PARTNER_LOGO_IMAGE;
    });
  }

  // Update Canonical, OG & Twitter Meta Tags dynamically from DOMAIN_NAME
  if (window.DOMAIN_NAME) {
    const rawDomain = window.DOMAIN_NAME.replace(/\/+$/, "");
    const pagePath = window.location.pathname.indexOf("privacy") !== -1 ? "/privacy-policy.html" : "/";
    const fullPageUrl = rawDomain + pagePath;

    let canonicalLink = document.querySelector("link[rel='canonical']");
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      if (document.head) document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = fullPageUrl;

    let ogUrl = document.querySelector("meta[property='og:url']");
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      if (document.head) document.head.appendChild(ogUrl);
    }
    ogUrl.content = fullPageUrl;

    let twUrl = document.querySelector("meta[name='twitter:url']");
    if (!twUrl) {
      twUrl = document.createElement("meta");
      twUrl.setAttribute("name", "twitter:url");
      if (document.head) document.head.appendChild(twUrl);
    }
    twUrl.content = fullPageUrl;
  }

  // Update Dynamic Domain Brand across site & Privacy Policy
  const domainBrand = typeof window.getDomainBrand === "function" ? window.getDomainBrand() : (window.PROJECT_SLUG ? window.PROJECT_SLUG.toLowerCase().replace(/[^a-z0-9_-]/g, "") : "");
  const domainBrandEls = document.querySelectorAll(".dynamic-domain-brand");
  domainBrandEls.forEach((el) => {
    el.textContent = domainBrand;
  });

  if (window.location.pathname.indexOf("privacy") !== -1) {
    if (window.PROJECT_NAME) {
      document.title = "Privacy Policy | " + window.PROJECT_NAME;
    }
  } else {
    if (window.PROJECT_NAME) {
      const city = window.CITY_DISPLAY ? " " + window.CITY_DISPLAY.charAt(0).toUpperCase() + window.CITY_DISPLAY.slice(1) : "";
      document.title = window.PROJECT_NAME + city + " | Luxury Residences";
    }
  }

  // Update Global Navigation Links
  const navLinks = window.NAV_LINKS;
  if (Array.isArray(navLinks)) {
    const desktopNav = document.querySelector(".navbar-links");
    if (desktopNav) {
      desktopNav.innerHTML = navLinks
        .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
        .join("");
    }
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu) {
      const ctaText = (window.GLOBAL_BUTTONS && window.GLOBAL_BUTTONS.navCta) || "Book Site Visit";
      mobileMenu.innerHTML =
        navLinks.map((l) => `<a href="${l.href}">${l.label}</a>`).join("") +
        `<button type="button" class="navbar-cta-btn" onclick="window.openLeadModal()">${ctaText}</button>`;
    }
  }

  // Update Global Buttons
  const btns = window.GLOBAL_BUTTONS;
  if (btns) {
    document.querySelectorAll(".navbar-cta-btn").forEach((el) => {
      if (btns.navCta) el.textContent = btns.navCta;
    });

    const floatTab = document.querySelector(".btn-floating-tab");
    if (floatTab && btns.floatingEnquire) floatTab.textContent = btns.floatingEnquire;

    const modalH = document.getElementById("leadModalHeading");
    if (modalH && btns.modalHeading) modalH.textContent = btns.modalHeading;

    const modalSub = document.querySelector("#modalForm button[type='submit']");
    if (modalSub && btns.modalSubmit) modalSub.textContent = btns.modalSubmit;

    // 1. Mobile Call Button
    const mCallSpan = document.querySelector("#mobile-call span");
    if (mCallSpan && btns.mobileCall) {
      mCallSpan.textContent = btns.mobileCall;
    }

    // 3. Mobile Enquire Button
    const mEnquireSpan = document.querySelector(".mobile-cta .enquire span, .sticky-bar-enquire span");
    if (mEnquireSpan && btns.mobileEnquire) {
      mEnquireSpan.textContent = btns.mobileEnquire;
    }

    // 4. Mobile WhatsApp Button
    const mWaSpan = document.querySelector(".mobile-cta .whatsapp span, #mobile-whatsapp span");
    if (mWaSpan && btns.mobileWhatsApp) {
      mWaSpan.textContent = btns.mobileWhatsApp;
    }
  }

  // Equalize desktop top-cta-bar height with header
  function syncTopCtaBarHeight() {
    const headerEl = document.querySelector("header");
    const ctaBarEl = document.querySelector(".top-cta-bar");
    if (headerEl && ctaBarEl && window.innerWidth >= 992) {
      const hHeight = headerEl.offsetHeight;
      if (hHeight > 0) {
        ctaBarEl.style.height = hHeight + "px";
        ctaBarEl.style.minHeight = hHeight + "px";
      }
    }
  }
  syncTopCtaBarHeight();
  window.addEventListener("resize", syncTopCtaBarHeight);

  // Sync hidden form inputs dynamically from config
  if (typeof window.autoPopulateTrackingForms === "function") {
    window.autoPopulateTrackingForms();
  }
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      if (typeof window.applyThemeColors === "function") {
        window.applyThemeColors();
      }
      window.applyProjectConfig();
    });
  } else {
    if (typeof window.applyThemeColors === "function") {
      window.applyThemeColors();
    }
    window.applyProjectConfig();
  }

  window.addEventListener("load", function () {
    if (typeof window.applyThemeColors === "function") {
      window.applyThemeColors();
    }
  });
}
