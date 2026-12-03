const fs = require("fs");
const path = require("path");
const config = require("./site-config");
const modeContent = require("./mode-content");

function loadData(relPath, fallback) {
  try {
    return require(path.join(__dirname, "..", relPath));
  } catch (_) {
    return fallback;
  }
}

function isFilled(val) {
  return typeof val === "string" && val.trim() !== "" && !val.includes("[TO BE PROVIDED BY CLIENT]");
}

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const rawTestimonials = loadData("data/testimonials.js", []);
const realTestimonials = Array.isArray(rawTestimonials)
  ? rawTestimonials.filter((t) => t && isFilled(t.quote) && isFilled(t.name))
  : [];

const rawCaseStudies = loadData("data/caseStudies.js", []);
const realCaseStudies = Array.isArray(rawCaseStudies)
  ? rawCaseStudies.filter(
      (c) =>
        c &&
        isFilled(c.industry) &&
        isFilled(c.clientChallenge) &&
        isFilled(c.whatWeDid) &&
        isFilled(c.measurableOutcome)
    )
  : [];

const HAS_REAL_CASE_STUDIES = realCaseStudies.length > 0 || Boolean(config.hasRealCaseStudies);
const founderData = loadData("data/founder.js", {});
const pricingData = loadData("data/pricing.js", { SHOW_INDICATIVE_PRICING: false, packages: {} });

const ROOT = path.resolve(__dirname, "..");
const IS_LAUNCH = config.MODE === "launch";

const PAGES = [
  { file: "index.html", active: "home" },
  { file: "about.html", active: "about", ctaTitle: "Talk to the people behind your HR compliance." },
  { file: "service.html", active: "service" },
  { file: "service-details.html", active: "service" },
  { file: "case-studies.html", active: "case-studies", ctaTitle: "Want results like these? Start with a free HR Readiness Call." },
  { file: "faq.html", active: "faq" },
  { file: "contact.html", active: "contact" },
  { file: "404.html", active: "" },
];

function wrapMarker(name, html) {
  return `<!-- GB:SHARED:${name}:START -->\n${html.trim()}\n<!-- GB:SHARED:${name}:END -->`;
}

function getSkipHtml() {
  return `    <a href="#smooth-content" class="gb-skip-link">Skip to main content</a>`;
}

function getOffcanvasHtml() {
  const phoneLink = config.phone
    ? `\n                            <a href="tel:${config.phone.replace(/[^+\d]/g, "")}" class="offcanvas__link"><i class="fa-solid fa-phone" aria-hidden="true"></i> ${config.phone}</a>`
    : "";
  const phoneDetail = config.phone
    ? `\n                            <div class="contact-details">\n                                <span class="sub-info">Phone</span>\n                                <p><a href="tel:${config.phone.replace(/[^+\d]/g, "")}">${config.phone}</a></p>\n                            </div>`
    : "";
  const linkedinHtml = config.linkedinUrl
    ? `\n                            <a href="${config.linkedinUrl}" target="_blank" rel="noopener noreferrer" aria-label="Geniebag Solutions on LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>`
    : "";

  return `        <!-- Offcanvas Area Start -->
        <div class="fix-area">
            <div class="offcanvas__info">
                <div class="offcanvas__wrapper">
                    <div class="offcanvas__content">
                        <div class="offcanvas__top d-flex justify-content-between align-items-center">
                            <div class="offcanvas__logo">
                                <a href="/">
                                    <img src="${config.logo}" alt="Geniebag Solutions" width="200" height="56">
                                </a>
                            </div>
                            <div class="offcanvas__close">
                                <button type="button" aria-label="Close navigation menu">
                                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                        <p class="text d-none d-xl-block">
                            Geniebag Solutions is an HR compliance and governance partner for SMEs and growing organisations across manufacturing, hospitality, engineering, healthcare, IT, and BFSI.
                        </p>
                        <div class="offcanvas__cta">
                            <a href="contact#contact-form" class="theme-btn offcanvas__book">Book a Free HR Readiness Call <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
                            <a href="mailto:${config.email}" class="offcanvas__link"><i class="fa-solid fa-envelope" aria-hidden="true"></i> ${config.email}</a>${phoneLink}
                        </div>
                        <div class="mobile-menu fix"></div>
                        <div class="off-contact-info">
                            <span class="info-title">Contact Info</span>
                            <div class="contact-details">
                                <span class="sub-info">Head Office</span>
                                <p>304 Aniket Complex, above Metro Showroom, opp. Jain Derasar, Girish Coldrink Cross Road, C.G. Road, Ahmedabad 380009</p>
                            </div>
                            <div class="contact-details">
                                <span class="sub-info">Email</span>
                                <p><a href="mailto:${config.email}">${config.email}</a></p>
                            </div>${phoneDetail}
                        </div>
                    </div>
                    <div class="social-icon-list">
                        <span class="follow-title">Connect:</span>
                        <div class="social-icon d-flex align-items-center">
                            <a href="mailto:${config.email}" aria-label="Email Geniebag Solutions"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>${linkedinHtml}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="offcanvas__overlay"></div>`;
}

function getHeaderHtml(activeKey) {
  const navItems = [
    { key: "home", href: "/", label: "Home" },
    { key: "about", href: "about", label: "About Us" },
    { key: "service", href: "service", label: "Services" },
    ...(!IS_LAUNCH || HAS_REAL_CASE_STUDIES
      ? [{ key: "case-studies", href: "case-studies", label: "Case Studies" }]
      : []),
    { key: "faq", href: "faq", label: "FAQ" },
    { key: "contact", href: "contact", label: "Contact" },
  ];

  const nav = navItems
    .map(
      (item) =>
        `                                        <li class="${activeKey === item.key ? "active" : ""}">\n                                            <a href="${item.href}">${item.label}</a>\n                                        </li>`
    )
    .join("\n");

  return `        <!-- Header Section Start -->
        <header id="header-sticky" class="header-1">
            <div class="container">
                <div class="mega-menu-wrapper">
                    <div class="header-main">
                        <a href="/" class="logo">
                            <img src="${config.logo}" alt="Geniebag Solutions" width="200" height="56" class="gb-logo--dark">
                            <img src="${config.logoLight}" alt="Geniebag Solutions" width="200" height="56" class="gb-logo--light">
                        </a>
                        <div class="header-right d-flex justify-content-end align-items-center">
                            <div class="mean__menu-wrapper">
                                <div class="main-menu">
                                    <nav id="mobile-menu" aria-label="Primary Navigation">
                                        <ul>
${nav}
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                            <a href="contact#contact-form" class="theme-btn header-bg">Book a Free HR Readiness Call <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
                            <div class="header__hamburger my-auto">
                                <button type="button" class="sidebar__toggle" aria-label="Open navigation menu">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>`;
}

function getCtaHtml(ctaTitle) {
  const waBtn = config.whatsappNumber
    ? `\n                                <a href="https://wa.me/${config.whatsappNumber}?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%20review." target="_blank" rel="noopener noreferrer" class="gbh-cta__btn gbh-cta__btn--ghost"><i class="fa-brands fa-whatsapp me-1" aria-hidden="true"></i> WhatsApp Us</a>`
    : `\n                                <a href="service#tiers" class="gbh-cta__btn gbh-cta__btn--ghost">View Engagement Packages</a>`;

  return `                <!-- Closing Call to Action Banner -->
                <section class="gbh-cta">
                    <div class="gbh-wrap">
                        <div class="gbh-cta__card wow fadeInUp" data-wow-delay=".1s">
                            <span class="gbh-cta__ring gbh-cta__ring--1" aria-hidden="true"></span>
                            <span class="gbh-cta__ring gbh-cta__ring--2" aria-hidden="true"></span>
                            <div class="gbh-cta__copy">
                                <span class="gbh-cta__kicker">HR Readiness Assessment</span>
                                <h2 class="gbh-cta__title">${ctaTitle || "Not sure where your HR gaps are?"}</h2>
                                <p class="gbh-cta__text">Start with a free 30-minute HR Readiness Call.</p>
                            </div>
                            <div class="gbh-cta__actions">
                                <a href="contact#contact-form" class="gbh-cta__btn gbh-cta__btn--light">Book a Free HR Readiness Call <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>${waBtn}
                            </div>
                        </div>
                    </div>
                </section>`;
}

function getFooterHtml() {
  const caseStudiesLi =
    !IS_LAUNCH || HAS_REAL_CASE_STUDIES ? `\n                                        <li><a href="case-studies">Case Studies</a></li>` : "";
  const hrEmailRow = config.hrEmail
    ? `\n                                    <p class="gb-footer__contact-row">\n                                        <a href="mailto:${config.hrEmail}" class="gb-footer__link"><i class="fa-solid fa-envelope me-2" aria-hidden="true"></i>${config.hrEmail}</a>\n                                    </p>`
    : "";
  const phoneRow = config.phone
    ? `\n                                    <p class="gb-footer__contact-row gb-mb-3">\n                                        <a href="tel:${config.phone.replace(/[^+\d]/g, "")}" class="gb-footer__link"><i class="fa-solid fa-phone me-2" aria-hidden="true"></i>${config.phone}</a>\n                                    </p>`
    : "";
  const linkedinHtml = config.linkedinUrl
    ? `\n                                        <a href="${config.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="gb-footer__social" aria-label="Geniebag Solutions on LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>`
    : "";

  return `                <!-- Footer Section Start -->
                <footer class="footer-section gb-footer fix">
                    <div class="container py-5">
                        <div class="row justify-content-between g-4">
                            <div class="col-xl-4 col-lg-4 col-md-6">
                                <div class="footer-widget-items">
                                    <div class="widget-head mb-3">
                                        <a href="/">
                                            <img src="${config.logo}" alt="Geniebag Solutions" width="240" height="60" loading="lazy" class="gb-footer__logo">
                                        </a>
                                    </div>
                                    <p class="gb-footer__desc">
                                        HR compliance and governance partner for SMEs and growing organisations across manufacturing, hospitality, engineering, healthcare, IT, and BFSI.
                                    </p>
                                    <div class="d-flex align-items-center gap-3">
                                        <a href="mailto:${config.email}" class="gb-footer__social" aria-label="Email Geniebag Solutions"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>${linkedinHtml}
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-2 col-lg-2 col-md-6">
                                <div class="footer-widget-items">
                                    <h4 class="gb-footer__heading">Quick Links</h4>
                                    <ul class="gb-footer__links">
                                        <li><a href="/">Home</a></li>
                                        <li><a href="about">About Us</a></li>
                                        <li><a href="service">Services</a></li>${caseStudiesLi}
                                        <li><a href="faq">FAQ</a></li>
                                        <li><a href="contact">Contact</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div class="col-xl-3 col-lg-3 col-md-6">
                                <div class="footer-widget-items">
                                    <h4 class="gb-footer__heading">Engagement Packages</h4>
                                    <ul class="gb-footer__links">
                                        <li><a href="service#tiers">HR Health Check</a></li>
                                        <li><a href="service#tiers">Comprehensive HR Audit</a></li>
                                        <li><a href="service#tiers">HR Governance &amp; Implementation Support</a></li>
                                        <li><a href="service-details">Audit &amp; Advisory Suite</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div class="col-xl-3 col-lg-3 col-md-6">
                                <div class="footer-widget-items">
                                    <h4 class="gb-footer__heading">Office &amp; Consultation</h4>
                                    <p class="gb-footer__desc gb-mb-2">
                                        304 Aniket Complex, above Metro Showroom, opp. Jain Derasar, Girish Coldrink Cross Road, C.G. Road, Ahmedabad 380009
                                    </p>
                                    <p class="gb-footer__contact-row">
                                        <a href="mailto:${config.email}" class="gb-footer__link"><i class="fa-solid fa-envelope me-2" aria-hidden="true"></i>${config.email}</a>
                                    </p>${hrEmailRow}${phoneRow}
                                    <div class="gb-footer__confidential">
                                        <i class="fa-solid fa-lock" aria-hidden="true"></i>
                                        <span>Your information is handled confidentially.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="gb-footer__bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
                            <p class="gb-m-0">&copy; 2026 <strong class="gb-text-white">Geniebag Solutions</strong>. All Rights Reserved.</p>
                            <p class="gb-m-0"><a href="contact#contact-form" class="gb-footer__link">Book a Free HR Readiness Call &rarr;</a></p>
                        </div>
                    </div>
                </footer>`;
}

function getTestimonialsHtml() {
  if (!realTestimonials.length) return "";
  const cards = realTestimonials
    .map((t) => {
      const logoHtml = isFilled(t.logo)
        ? `<img loading="lazy" decoding="async" src="${esc(t.logo)}" alt="${esc(t.company || t.name)}" class="gb-voice-card__logo">`
        : "";
      const industryHtml = isFilled(t.industry)
        ? `<span class="gb-voice-card__industry">${esc(t.industry)}</span>`
        : "";
      const metaParts = [t.designation, t.company].filter(isFilled).map(esc);
      return `                            <article class="gb-voice-card">
                                <div>
                                    ${industryHtml || logoHtml ? `<div class="gb-voice-card__top">${industryHtml}${logoHtml}</div>` : ""}
                                    <blockquote>&ldquo;${esc(t.quote)}&rdquo;</blockquote>
                                </div>
                                <div class="gb-voice-card__author">
                                    <p class="gb-voice-card__name">${esc(t.name)}</p>
                                    ${metaParts.length ? `<p class="gb-voice-card__meta">${metaParts.join(" &bull; ")}</p>` : ""}
                                </div>
                            </article>`;
    })
    .join("\n");

  return `                <!-- Client Voices (rendered from data/testimonials.js) -->
                <section class="gb-sec" id="client-voices">
                    <div class="container">
                        <div class="gb-section-head">
                            <span class="gb-section-head__eyebrow">Client Voices</span>
                            <h2 class="gb-sec__title">What Leadership Teams Say</h2>
                            <p class="gb-sec__sub">Verified feedback from organisations partnering with Geniebag Solutions.</p>
                        </div>
                        <div class="gb-voices-grid">
${cards}
                        </div>
                    </div>
                </section>`;
}

function renderCaseStudyCards(entries) {
  return entries
    .map((c) => {
      const clientLabel = c.anonymised
        ? isFilled(c.anonymisedLabel)
          ? c.anonymisedLabel
          : `A ${c.industry.toLowerCase()} company`
        : isFilled(c.company)
        ? c.company
        : c.industry;
      const quoteHtml = isFilled(c.quote)
        ? `<blockquote class="gb-cs-prod-card__quote">&ldquo;${esc(c.quote)}&rdquo;</blockquote>`
        : "";
      return `                            <article class="gb-cs-prod-card">
                                <div>
                                    <div class="gb-cs-prod-card__badges">
                                        <span class="gb-cs-pill">${esc(c.industry)}</span>
                                        ${c.anonymised ? `<span class="gb-cs-pill gb-cs-pill--size">Anonymised Client</span>` : ""}
                                    </div>
                                    <h3 class="gb-cs-prod-card__title">${esc(clientLabel)}</h3>
                                    <dl>
                                        <div><dt>Client Challenge</dt><dd>${esc(c.clientChallenge)}</dd></div>
                                        <div><dt>What We Did</dt><dd>${esc(c.whatWeDid)}</dd></div>
                                        <div><dt>Measurable Outcome</dt><dd>${esc(c.measurableOutcome)}</dd></div>
                                    </dl>
                                </div>
                                ${quoteHtml}
                            </article>`;
    })
    .join("\n");
}

function getCaseStudiesHomeHtml() {
  if (!realCaseStudies.length) return "";
  const cards = renderCaseStudyCards(realCaseStudies.slice(0, 3));
  return `                <!-- Case Studies Teaser (rendered from data/caseStudies.js) -->
                <section class="gb-sec gb-sec--soft" id="case-studies-teaser">
                    <div class="container">
                        <div class="gb-section-head">
                            <span class="gb-section-head__eyebrow">Case Studies</span>
                            <h2 class="gb-sec__title">Measurable HR Compliance Outcomes</h2>
                            <p class="gb-sec__sub">Practical governance results across growing businesses.</p>
                        </div>
                        <div class="gb-cs-prod-grid">
${cards}
                        </div>
                        <div class="text-center mt-4">
                            <a href="case-studies" class="theme-btn gb-btn-secondary">
                                <span class="btn-title">View All Case Studies</span>
                                <span class="btn-arrow-right"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
                            </a>
                        </div>
                    </div>
                </section>`;
}

function getCaseStudiesPageHtml() {
  if (!realCaseStudies.length) return "";
  const cards = renderCaseStudyCards(realCaseStudies);
  return `                <section class="gb-sec gb-sec--soft" id="case-studies-list">
                    <div class="container">
                        <div class="gb-section-head">
                            <span class="gb-section-head__eyebrow">Verified Engagements</span>
                            <h2 class="gb-sec__title">Practical Impact Across Sectors</h2>
                        </div>
                        <div class="gb-cs-prod-grid">
${cards}
                        </div>
                    </div>
                </section>`;
}

function getFounderMetaHtml() {
  if (!IS_LAUNCH) return modeContent.aboutFounderReview;
  const rows = [
    `<p><strong>Professional Background &amp; Experience:</strong> 18+ years in HR and outsourcing across India and international markets, supporting SMEs and growing organisations with HR compliance, audits, and governance.</p>`,
  ];
  if (isFilled(founderData.notableExperience)) {
    rows.push(`<p><strong>Notable Experience:</strong> ${esc(founderData.notableExperience)}</p>`);
  }
  if (isFilled(founderData.qualifications)) {
    rows.push(`<p><strong>Qualifications:</strong> ${esc(founderData.qualifications)}</p>`);
  }
  if (isFilled(founderData.certificationsAndMemberships)) {
    rows.push(`<p><strong>Certifications &amp; Memberships:</strong> ${esc(founderData.certificationsAndMemberships)}</p>`);
  }
  if (isFilled(founderData.bioParagraph)) {
    rows.push(`<p class="gba-founder-bio">${esc(founderData.bioParagraph)}</p>`);
  }
  return `                                <div class="gba-founder-meta wow fadeInUp" data-wow-delay=".3s">\n                                    ${rows.join("\n                                    ")}\n                                </div>`;
}

function getFounderLinkedinUrl() {
  if (isFilled(founderData.linkedinUrl)) return founderData.linkedinUrl.trim();
  if (isFilled(config.founderLinkedinUrl)) return config.founderLinkedinUrl.trim();
  return "";
}

function getPackagePriceHtml(pkgKey) {
  const show = Boolean(pricingData && pricingData.SHOW_INDICATIVE_PRICING);
  const pkgs = (pricingData && pricingData.packages) || {};
  const range = pkgs[pkgKey] || (config.pricing && config.pricing[pkgKey]) || "";
  if (show && isFilled(range)) {
    return `<div class="gb-pkg-card__price"><span class="gb-pkg-card__starting">Starting from ${esc(range)}</span><span class="gb-pkg-card__quote-note">Custom quote based on employee strength</span></div>`;
  }
  return `<div class="gb-pkg-card__price">Custom quote based on employee strength</div>`;
}

function getWhatsappHtml() {
  if (!config.whatsappNumber) return "";
  return `    <!-- Floating WhatsApp Enquiry Button -->
    <a href="https://wa.me/${config.whatsappNumber}?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%20review." target="_blank" rel="noopener noreferrer" class="gb-whatsapp-float" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>`;
}

function getContactCardsHtml() {
  const cleanPhone = config.phone ? config.phone.replace(/[^+\d]/g, "") : "";
  const waOrPhoneParts = [];
  if (config.whatsappNumber) {
    waOrPhoneParts.push(`<a href="https://wa.me/${config.whatsappNumber}?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%20review." target="_blank" rel="noopener noreferrer">WhatsApp Us</a>`);
  }
  if (config.phone) {
    waOrPhoneParts.push(`<a href="tel:${cleanPhone}">${config.phone}</a>`);
  }
  const waCard = waOrPhoneParts.length
    ? `\n                            <li data-reveal>\n                                <div class="gbc-card">\n                                    <span class="gbc-card__icon gb-u-62" aria-hidden="true"><i class="fa-brands fa-whatsapp"></i></span>\n                                    <div class="gbc-card__body">\n                                        <p class="gbc-card__label">WhatsApp &amp; Click to Call</p>\n                                        <p class="gbc-card__value">\n                                            ${waOrPhoneParts.join("\n                                            &bull;\n                                            ")}\n                                        </p>\n                                    </div>\n                                </div>\n                            </li>`
    : "";

  return `                        <ul class="gbc-info" role="list">
                            <li data-reveal>
                                <div class="gbc-card">
                                    <span class="gbc-card__icon" aria-hidden="true"><i class="fa-solid fa-envelope"></i></span>
                                    <div class="gbc-card__body">
                                        <p class="gbc-card__label">Click to Email</p>
                                        <p class="gbc-card__value"><a href="mailto:${config.email}">${config.email}</a>${config.hrEmail ? ` &bull; <a href="mailto:${config.hrEmail}">${config.hrEmail}</a>` : ""}</p>
                                    </div>
                                    <button type="button" class="gbc-copy" data-copy="${config.email}" aria-label="Copy email address">
                                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                                    </button>
                                </div>
                            </li>${waCard}
                            <li data-reveal>
                                <div class="gbc-card">
                                    <span class="gbc-card__icon" aria-hidden="true"><i class="fa-solid fa-location-dot"></i></span>
                                    <div class="gbc-card__body">
                                        <p class="gbc-card__label">Head Office (Ahmedabad)</p>
                                        <p class="gbc-card__value gb-u-63">304 Aniket Complex, above Metro Showroom, opp. Jain Derasar, Girish Coldrink Cross Road, C.G. Road, Ahmedabad 380009</p>
                                    </div>
                                </div>
                            </li>
                        </ul>`;
}

function replaceOrInsertMarker(content, name, replacementHtml, fallbackRegex) {
  const start = `<!-- GB:SHARED:${name}:START -->`;
  const end = `<!-- GB:SHARED:${name}:END -->`;
  const wrapped = wrapMarker(name, replacementHtml);
  const markerRe = new RegExp(
    start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    "m"
  );
  if (markerRe.test(content)) return content.replace(markerRe, wrapped);
  if (fallbackRegex && fallbackRegex.test(content)) return content.replace(fallbackRegex, wrapped);
  return content;
}

function replaceModeBlock(content, name, innerHtml, fallbackRegex) {
  const start = `<!-- GB:MODE:${name}:START -->`;
  const end = `<!-- GB:MODE:${name}:END -->`;
  const wrapped = `${start}\n${innerHtml}\n${end}`;
  const markerRe = new RegExp(
    start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    "m"
  );
  if (markerRe.test(content)) return content.replace(markerRe, wrapped);
  if (fallbackRegex && fallbackRegex.test(content)) return content.replace(fallbackRegex, wrapped);
  return content;
}

function replaceDataBlock(content, name, innerHtml) {
  const start = `<!-- GB:DATA:${name}:START -->`;
  const end = `<!-- GB:DATA:${name}:END -->`;
  const wrapped = innerHtml ? `${start}\n${innerHtml}\n${end}` : `${start}\n${end}`;
  const markerRe = new RegExp(
    start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    "m"
  );
  return markerRe.test(content) ? content.replace(markerRe, wrapped) : content;
}

function ensureThemeCss(content) {
  if (/geniebag-theme\.css|site\.min\.css/.test(content)) return content;
  return content.replace(
    /(<link\s+rel="stylesheet"\s+href="assets\/css\/main\.css"[^>]*>)/i,
    '$1\n        <link rel="stylesheet" href="assets/css/geniebag-theme.css">'
  );
}

function applyModeToPage(file, html) {
  // Always clean empty config fields in both modes
  if (!config.phone && !config.whatsappNumber) {
    html = html.replace(/<li[^>]*>\s*<div class="gbc-card">[\s\S]*?WhatsApp &amp; Click to Call[\s\S]*?<\/li>/gi, "");
  }
  if (!config.businessHours) {
    html = html.replace(/<p[^>]*>Hours: \[PLACEHOLDER: Business hours\]<\/p>/gi, "");
  }
  if (!config.bookingLink) {
    html = html.replace(
      /Request a preferred date and time below, or book directly via our calendar link:\s*<a[^>]*>\[PLACEHOLDER_BOOKING_LINK\]<\/a>/gi,
      "Request a preferred date and time below."
    );
  }
  if (!config.founderLinkedinUrl) {
    html = html.replace(/<a href="\[PLACEHOLDER_LINKEDIN_URL\][^>]*>[\s\S]*?<\/a>/gi, "");
  }
  if (!config.whatsappNumber) {
    html = html.replace(/<a href="https:\/\/wa\.me\/\[PLACEHOLDER_NUMBER\][^>]*>[\s\S]*?<\/a>/gi, "");
  }

  // Reversible mode blocks
  if (file === "index.html") {
    html = replaceDataBlock(html, "TESTIMONIALS", getTestimonialsHtml());
    html = replaceDataBlock(html, "CASE_STUDIES_HOME", getCaseStudiesHomeHtml());
    html = replaceModeBlock(
      html,
      "HOME_PROOF",
      IS_LAUNCH ? "" : modeContent.homeProofReview,
      /<!-- 7\. Proof[\s\S]*?<section class="gb-sec gb-sec--soft" id="proof">[\s\S]*?<\/section>/i
    );
  }

  if (file === "about.html") {
    html = replaceModeBlock(
      html,
      "ABOUT_FOUNDER",
      getFounderMetaHtml(),
      /<div class="gba-founder-meta[\s\S]*?<\/div>/i
    );
    const fLinkedin = getFounderLinkedinUrl();
    html = replaceDataBlock(
      html,
      "FOUNDER_SOCIAL",
      fLinkedin
        ? `                                        <a href="${esc(fLinkedin)}" target="_blank" rel="noopener noreferrer" aria-label="Krishant on LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>`
        : ""
    );
    html = replaceDataBlock(
      html,
      "FOUNDER_LINKEDIN_BTN",
      fLinkedin
        ? `                                    <a href="${esc(fLinkedin)}" target="_blank" rel="noopener noreferrer" class="theme-btn gb-btn-secondary"><span class="btn-title"><i class="fa-brands fa-linkedin-in me-1" aria-hidden="true"></i> Connect on LinkedIn</span></a>`
        : ""
    );
    html = replaceModeBlock(
      html,
      "ABOUT_WHY",
      IS_LAUNCH ? "" : modeContent.aboutWhyReview,
      /<div class="gba-why-started[\s\S]*?<\/div>/i
    );
    html = replaceModeBlock(
      html,
      "ABOUT_CONF",
      IS_LAUNCH ? modeContent.aboutConfLaunch : modeContent.aboutConfReview,
      /<!-- 6\. Confidentiality and Data Handling -->[\s\S]*?<section[^>]*id="confidentiality">[\s\S]*?<\/section>/i
    );
  }

  if (file === "service.html") {
    html = replaceDataBlock(html, "PRICE_HEALTH", getPackagePriceHtml("healthCheck"));
    html = replaceDataBlock(html, "PRICE_AUDIT", getPackagePriceHtml("comprehensiveAudit"));
    html = replaceDataBlock(html, "PRICE_GOVERNANCE", getPackagePriceHtml("governanceSupport"));
  }

  if (file === "case-studies.html") {
    // Remove any duplicate inline CTA band above GB:SHARED:CTA
    html = html.replace(/<!-- 6\. Final CTA Band -->[\s\S]*?(?=<!-- Closing Call to Action Banner -->|<!-- GB:SHARED:CTA:START -->)/i, "");
    if (IS_LAUNCH && !HAS_REAL_CASE_STUDIES) {
      if (!/name="robots"/i.test(html)) {
        html = html.replace("</head>", '        <meta name="robots" content="noindex">\n    </head>');
      }
    } else {
      html = html.replace(/\s*<meta\s+name="robots"\s+content="noindex">\s*/gi, "\n");
    }
    html = replaceModeBlock(
      html,
      "CASE_STUDIES_BODY",
      HAS_REAL_CASE_STUDIES ? getCaseStudiesPageHtml() : IS_LAUNCH ? "" : modeContent.caseStudiesReviewBody,
      /<!-- 2\. Client Logos -->[\s\S]*?(?=<!-- Closing Call to Action Banner -->|<!-- GB:SHARED:CTA:START -->)/i
    );
  }

  if (file === "faq.html") {
    for (const rw of modeContent.faqRewrites) {
      const from = IS_LAUNCH ? rw.review : rw.launch;
      const to = IS_LAUNCH ? rw.launch : rw.review;
      html = html.split(from).join(to);
    }
  }

  if (file === "contact.html") {
    html = replaceOrInsertMarker(
      html,
      "CONTACT_CARDS",
      getContactCardsHtml(),
      /<ul class="gbc-info"[\s\S]*?<\/ul>/i
    );
    const slaReview = "We&rsquo;ll respond within one business day. <span>[CONFIRM SLA]</span>";
    const slaLaunch = "We&rsquo;ll get back to you promptly.";
    if (IS_LAUNCH) {
      html = html.replace(/We&rsquo;ll respond within one business day\.\s*(?:<span[^>]*>\[CONFIRM SLA\]<\/span>)?/i, slaLaunch);
    } else {
      html = html.replace(slaLaunch, slaReview);
    }
  }

  return html;
}

for (const page of PAGES) {
  const filePath = path.join(ROOT, page.file);
  if (!fs.existsSync(filePath)) {
    console.warn(`Skipping missing file: ${page.file}`);
    continue;
  }
  let html = fs.readFileSync(filePath, "utf8");

  html = ensureThemeCss(html);
  html = replaceOrInsertMarker(html, "SKIP", getSkipHtml(), /(<body[^>]*>)/i);
  html = replaceOrInsertMarker(
    html,
    "OFFCANVAS",
    getOffcanvasHtml(),
    /\s*<!--\s*Offcanvas Area Start\s*-->[\s\S]*?<div class="offcanvas__overlay"><\/div>/i
  );
  html = replaceOrInsertMarker(
    html,
    "HEADER",
    getHeaderHtml(page.active),
    /\s*<!--\s*Header Section Start\s*-->[\s\S]*?<\/header>/i
  );
  html = replaceOrInsertMarker(
    html,
    "CTA",
    getCtaHtml(page.ctaTitle),
    /\s*<!--\s*Closing Call to Action Banner[\s\S]*?<\/section>/i
  );
  html = replaceOrInsertMarker(
    html,
    "FOOTER",
    getFooterHtml(),
    /\s*<!--\s*Footer Section Start\s*-->[\s\S]*?<\/footer>/i
  );
  html = replaceOrInsertMarker(
    html,
    "WHATSAPP",
    getWhatsappHtml(),
    /\s*<!--\s*Floating WhatsApp Enquiry Button\s*-->[\s\S]*?<\/a>/i
  );

  html = applyModeToPage(page.file, html);

  fs.writeFileSync(filePath, html, "utf8");
  console.log(`Synced (${config.MODE}): ${page.file}`);
}

// Update sitemap.xml dynamically based on MODE
const sitemapUrls = [
  { loc: "https://genibag2-0.vercel.app/", prio: "1.0" },
  { loc: "https://genibag2-0.vercel.app/about", prio: "0.8" },
  { loc: "https://genibag2-0.vercel.app/service", prio: "0.9" },
  { loc: "https://genibag2-0.vercel.app/service-details", prio: "0.8" },
  ...(!IS_LAUNCH || HAS_REAL_CASE_STUDIES ? [{ loc: "https://genibag2-0.vercel.app/case-studies", prio: "0.8" }] : []),
  { loc: "https://genibag2-0.vercel.app/faq", prio: "0.7" },
  { loc: "https://genibag2-0.vercel.app/contact", prio: "0.9" },
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
  .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <priority>${u.prio}</priority>\n  </url>`)
  .join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

// Update vercel.json 302 redirect for /case-studies in launch mode
const vercelPath = path.join(ROOT, "vercel.json");
const vercelCfg = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
if (IS_LAUNCH && !HAS_REAL_CASE_STUDIES) {
  vercelCfg.redirects = [{ source: "/case-studies", destination: "/about", permanent: false }];
} else {
  delete vercelCfg.redirects;
}
fs.writeFileSync(vercelPath, JSON.stringify(vercelCfg, null, 2) + "\n", "utf8");
console.log(`Updated sitemap.xml & vercel.json for MODE=${config.MODE}`);
