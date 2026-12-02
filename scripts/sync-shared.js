const fs = require("fs");
const path = require("path");
const config = require("./site-config");

const ROOT = path.resolve(__dirname, "..");
const IS_LAUNCH = config.MODE === "launch";

const PAGES = [
  { file: "index.html", active: "home" },
  { file: "about.html", active: "about", ctaTitle: "Talk to the people behind your HR compliance." },
  { file: "service.html", active: "service" },
  { file: "service-details.html", active: "service" },
  { file: "case-studies.html", active: "case-studies" },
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
    ...(!IS_LAUNCH || config.hasRealCaseStudies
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
    !IS_LAUNCH || config.hasRealCaseStudies ? `\n                                        <li><a href="case-studies">Case Studies</a></li>` : "";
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
                                    </p>${phoneRow}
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

function getWhatsappHtml() {
  if (!config.whatsappNumber) return "";
  return `    <!-- Floating WhatsApp Enquiry Button -->
    <a href="https://wa.me/${config.whatsappNumber}?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%20review." target="_blank" rel="noopener noreferrer" class="gb-whatsapp-float" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>`;
}

function replaceOrInsertMarker(content, name, replacementHtml, fallbackRegex) {
  const start = `<!-- GB:SHARED:${name}:START -->`;
  const end = `<!-- GB:SHARED:${name}:END -->`;
  const wrapped = wrapMarker(name, replacementHtml);

  const markerRe = new RegExp(
    start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
      "[\\s\\S]*?" +
      end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    "m"
  );

  if (markerRe.test(content)) {
    return content.replace(markerRe, wrapped);
  }
  if (fallbackRegex && fallbackRegex.test(content)) {
    return content.replace(fallbackRegex, wrapped);
  }
  return content;
}

function ensureThemeCss(content) {
  if (/geniebag-theme\.css|site\.min\.css/.test(content)) return content;
  return content.replace(
    /(<link\s+rel="stylesheet"\s+href="assets\/css\/main\.css"[^>]*>)/i,
    '$1\n        <link rel="stylesheet" href="assets/css/geniebag-theme.css">'
  );
}

// Mode-specific placeholder handling on individual pages (non-destructive via GB:MODE markers or clean omission)
function applyModeToPage(file, html) {
  // Always remove empty placeholder values for phone / whatsapp / booking / hours / linkedin in BOTH modes
  if (!config.phone && !config.whatsappNumber) {
    html = html.replace(/<li[^>]*>\s*<div class="gbc-card">[\s\S]*?WhatsApp &amp; Click to Call[\s\S]*?<\/li>/gi, "");
  } else if (!config.whatsappNumber && config.phone) {
    html = html.replace(/<a href="https:\/\/wa\.me\/\[PLACEHOLDER_NUMBER\][^>]*>WhatsApp Us<\/a>\s*&bull;\s*/gi, "");
  } else if (!config.phone && config.whatsappNumber) {
    html = html.replace(/\s*&bull;\s*<a href="tel:\[PLACEHOLDER_PHONE\]">\[PLACEHOLDER_PHONE\]<\/a>/gi, "");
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

  if (IS_LAUNCH) {
    // Remove [CONFIRM SLA]
    html = html.replace(/\s*<span[^>]*>\[CONFIRM SLA\]<\/span>/gi, "");

    if (file === "index.html") {
      html = html.replace(/<!-- 7\. Proof[\s\S]*?<section class="gb-sec gb-sec--soft" id="proof">[\s\S]*?<\/section>/i, "");
    }
    if (file === "about.html") {
      html = html.replace(/\s*\[PLACEHOLDER:[^\]]*\]/gi, "");
      html = html.replace(/<div class="gba-why-started[\s\S]*?<\/div>/gi, "");
      html = html.replace(/<!-- 6\. Confidentiality and Data Handling -->[\s\S]*?<section[^>]*id="confidentiality">[\s\S]*?<\/section>/i, "");
    }
    if (file === "case-studies.html" && !config.hasRealCaseStudies) {
      if (!/name="robots"/i.test(html)) {
        html = html.replace("</head>", '        <meta name="robots" content="noindex">\n    </head>');
      }
      html = html.replace(/<!-- 2\. Client Logos -->[\s\S]*?<!-- 6\. Final CTA Band -->/i,
        `<section class="gb-sec gb-sec--soft"><div class="container"><p class="gb-sec__sub">Case studies and client proof are being prepared for publication.</p></div></section>\n\n                <!-- 6. Final CTA Band -->`
      );
    }
    if (file === "faq.html") {
      // Remove [CONFIRM WITH GENIEBAG] items from DOM and JSON-LD in launch mode
      html = html.replace(/<article class="gb-faq-item"[^>]*>[\s\S]*?\[CONFIRM WITH GENIEBAG\][\s\S]*?<\/article>/gi, "");
      html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i, (_, raw) => {
        try {
          const data = JSON.parse(raw);
          if (Array.isArray(data.mainEntity)) {
            data.mainEntity = data.mainEntity.filter((q) => !/\[CONFIRM WITH GENIEBAG\]/i.test(q.acceptedAnswer.text));
          }
          return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n        </script>`;
        } catch {
          return _;
        }
      });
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
