const fs = require("fs");
const path = require("path");
const config = require("./site-config");

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ROOT = path.resolve(__dirname, "..");

const content = require("../data/site-content");
const BRAND = config.brandName;
const SERVICES = content.services;

const PAGES = [
  { file: "index.html", active: "home" },
  { file: "about.html", active: "about" },
  { file: "service.html", active: "service" },
  ...SERVICES.map((s) => ({ file: `${s.slug}.html`, active: "service" })),
  { file: "industries.html", active: "industries" },
  { file: "global-presence.html", active: "global-presence" },
  { file: "clients.html", active: "clients" },
  { file: "careers.html", active: "careers", ctaTitle: "Looking to hire? Let’s Build Something Better Together." },
  { file: "contact.html", active: "contact" },
  { file: "privacy-notice.html", active: "" },
  { file: "404.html", active: "" },
];

// Retired pages and where they now point (Part A: service-details; Part C decision 2: faq, case-studies)
const REDIRECTS = [
  { from: "/service-details", to: "/hr-compliance-audit" },
  { from: "/faq", to: "/hr-compliance-audit" },
  { from: "/case-studies", to: "/clients" },
];
// Extra pages in the sitemap that are not part of the main navigation
const EXTRA_SITEMAP_PAGES = [{ slug: "privacy-notice", prio: "0.3" }];

function wrapMarker(name, html) {
  return `<!-- GB:SHARED:${name}:START -->\n${html.trim()}\n<!-- GB:SHARED:${name}:END -->`;
}

function getSkipHtml() {
  return `    <a href="#smooth-content" class="gb-skip-link">Skip to main content</a>`;
}

const WA_TEXT = "Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20my%20requirement.";
const telHref = () => `tel:${config.phone.replace(/[^+\d]/g, "")}`;
const CONSULT_LABEL = "Request a Consultation";

function getOffcanvasHtml() {
  const phoneLink = config.phone
    ? `\n                            <a href="${telHref()}" class="offcanvas__link"><i class="fa-regular fa-phone" aria-hidden="true"></i> ${config.phone}</a>`
    : "";
  const phoneDetail = config.phone
    ? `\n                            <div class="contact-details">\n                                <span class="sub-info">Phone</span>\n                                <p><a href="${telHref()}">${config.phone}</a></p>\n                            </div>`
    : "";
  const linkedinHtml = config.linkedinUrl
    ? `\n                            <a href="${config.linkedinUrl}" target="_blank" rel="noopener noreferrer" aria-label="Geniebag on LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>`
    : "";

  return `        <!-- Offcanvas Area Start -->
        <div class="fix-area">
            <div class="offcanvas__info">
                <div class="offcanvas__wrapper">
                    <div class="offcanvas__content">
                        <div class="offcanvas__top d-flex justify-content-between align-items-center">
                            <div class="offcanvas__logo">
                                <a href="/">
                                    <img src="${config.logo}" alt="${esc(BRAND)}" width="200" height="56">
                                </a>
                            </div>
                            <div class="offcanvas__close">
                                <button type="button" aria-label="Close navigation menu">
                                    <i class="fa-regular fa-xmark" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                        <p class="text d-none d-xl-block">
                            ${esc(content.home.sub)}
                        </p>
                        <div class="offcanvas__cta">
                            <a href="contact#contact-form" class="theme-btn offcanvas__book">${CONSULT_LABEL} <i class="fa-regular fa-arrow-right" aria-hidden="true"></i></a>
                            <a href="mailto:${config.email}" class="offcanvas__link"><i class="fa-regular fa-envelope" aria-hidden="true"></i> ${config.email}</a>${phoneLink}
                        </div>
                        <div class="mobile-menu fix"></div>
                        <div class="off-contact-info">
                            <span class="info-title">Contact Info</span>
                            <div class="contact-details">
                                <span class="sub-info">Head Office</span>
                                <p>${esc(config.address)}</p>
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
                            <a href="mailto:${config.email}" aria-label="Email Geniebag"><i class="fa-regular fa-envelope" aria-hidden="true"></i></a>${linkedinHtml}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="offcanvas__overlay"></div>`;
}

function getHeaderHtml(activeKey) {
  // Navigation order from the website guide (PDF section 18).
  const navItems = [
    { key: "home", href: "/", label: "Home" },
    { key: "about", href: "about", label: "About Us" },
    {
      key: "service",
      href: "service",
      label: "Services",
      children: [
        { href: "service", label: "All Services" },
        ...SERVICES.map((s) => ({ href: s.slug, label: s.nav, featured: s.featured })),
      ],
    },
    { key: "industries", href: "industries", label: "Industries" },
    { key: "global-presence", href: "global-presence", label: "Global Presence" },
    { key: "clients", href: "clients", label: "Our Clients" },
    { key: "careers", href: "careers", label: "Careers" },
    { key: "contact", href: "contact", label: "Contact Us" },
  ];

  const nav = navItems
    .map((item) => {
      const cls = [activeKey === item.key ? "active" : "", item.children ? "has-dropdown" : ""].filter(Boolean).join(" ");
      if (!item.children) {
        return `                                        <li class="${cls}">\n                                            <a href="${item.href}">${item.label}</a>\n                                        </li>`;
      }
      const sub = item.children
        .map(
          (ch) =>
            `                                                <li><a href="${ch.href}">${esc(ch.label)}${
              ch.featured ? ' <span class="gb-nav-badge">Featured</span>' : ""
            }</a></li>`
        )
        .join("\n");
      return `                                        <li class="${cls}">\n                                            <a href="${item.href}">${item.label} <i class="fa-regular fa-chevron-down" aria-hidden="true"></i></a>\n                                            <ul class="submenu">\n${sub}\n                                            </ul>\n                                        </li>`;
    })
    .join("\n");

  return `        <!-- Header Section Start -->
        <header id="header-sticky" class="header-1">
            <div class="container">
                <div class="mega-menu-wrapper">
                    <div class="header-main">
                        <a href="/" class="logo">
                            <img src="${config.logo}" alt="${esc(BRAND)}" width="200" height="56" class="gb-logo--dark">
                            <img src="${config.logoLight}" alt="${esc(BRAND)}" width="200" height="56" class="gb-logo--light">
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
                            <a href="contact#contact-form" class="theme-btn header-bg">${CONSULT_LABEL} <i class="fa-regular fa-arrow-right" aria-hidden="true"></i></a>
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
  const second = config.whatsappNumber
    ? `\n                                <a href="https://wa.me/${config.whatsappNumber}?text=${WA_TEXT}" target="_blank" rel="noopener noreferrer" class="gbh-cta__btn gbh-cta__btn--ghost"><i class="fa-brands fa-whatsapp me-1" aria-hidden="true"></i> WhatsApp Us</a>`
    : config.phone
    ? `\n                                <a href="${telHref()}" class="gbh-cta__btn gbh-cta__btn--ghost"><i class="fa-regular fa-phone me-1" aria-hidden="true"></i> ${config.phone}</a>`
    : "";

  return `                <!-- Closing Call to Action Banner -->
                <section class="gbh-cta">
                    <div class="gbh-wrap">
                        <div class="gbh-cta__card wow fadeInUp" data-wow-delay=".1s">
                            <span class="gbh-cta__ring gbh-cta__ring--1" aria-hidden="true"></span>
                            <span class="gbh-cta__ring gbh-cta__ring--2" aria-hidden="true"></span>
                            <div class="gbh-cta__copy">
                                <span class="gbh-cta__kicker">Contact Us</span>
                                <h2 class="gbh-cta__title">${esc(ctaTitle || "Let’s Build Something Better Together.")}</h2>
                                <p class="gbh-cta__text">Connect with us to discuss a customised solution.</p>
                            </div>
                            <div class="gbh-cta__actions">
                                <a href="contact#contact-form" class="gbh-cta__btn gbh-cta__btn--light">${CONSULT_LABEL} <i class="fa-regular fa-arrow-right" aria-hidden="true"></i></a>${second}
                            </div>
                        </div>
                    </div>
                </section>`;
}

function getFooterHtml() {
  const hrEmailRow = config.hrEmail
    ? `\n                                    <p class="gb-footer__contact-row">\n                                        <a href="mailto:${config.hrEmail}" class="gb-footer__link"><i class="fa-regular fa-envelope me-2" aria-hidden="true"></i>${config.hrEmail}</a>\n                                    </p>`
    : "";
  const phoneRow = config.phone
    ? `\n                                    <p class="gb-footer__contact-row gb-mb-3">\n                                        <a href="${telHref()}" class="gb-footer__link"><i class="fa-regular fa-phone me-2" aria-hidden="true"></i>${config.phone}</a>\n                                    </p>`
    : "";
  const linkedinHtml = config.linkedinUrl
    ? `\n                                        <a href="${config.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="gb-footer__social" aria-label="Geniebag on LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>`
    : "";
  const serviceLinks = SERVICES.map(
    (s) => `                                        <li><a href="${s.slug}">${esc(s.nav)}</a></li>`
  ).join("\n");

  return `                <!-- Footer Section Start -->
                <footer class="footer-section gb-footer fix">
                    <div class="container py-5">
                        <div class="row justify-content-between g-4">
                            <div class="col-xl-3 col-lg-6 col-md-6">
                                <div class="footer-widget-items">
                                    <div class="widget-head mb-3">
                                        <a href="/">
                                            <img src="${config.logo}" alt="${esc(BRAND)}" width="240" height="60" loading="lazy" class="gb-footer__logo">
                                        </a>
                                    </div>
                                    <p class="gb-footer__desc">
                                        ${esc(content.home.sub)}
                                    </p>
                                    <p class="gb-footer__desc"><strong class="gb-text-white">${esc(content.brand.tagline)}</strong></p>
                                    <div class="d-flex align-items-center gap-3">
                                        <a href="mailto:${config.email}" class="gb-footer__social" aria-label="Email Geniebag"><i class="fa-regular fa-envelope" aria-hidden="true"></i></a>${linkedinHtml}
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-3 col-lg-6 col-md-6">
                                <div class="footer-widget-items">
                                    <h2 class="gb-footer__heading">Services</h2>
                                    <ul class="gb-footer__links">
${serviceLinks}
                                    </ul>
                                </div>
                            </div>
                            <div class="col-xl-2 col-lg-6 col-md-6">
                                <div class="footer-widget-items">
                                    <h2 class="gb-footer__heading">Company</h2>
                                    <ul class="gb-footer__links">
                                        <li><a href="about">About Us</a></li>
                                        <li><a href="industries">Industries</a></li>
                                        <li><a href="global-presence">Global Presence</a></li>
                                        <li><a href="clients">Our Clients</a></li>
                                        <li><a href="careers">Careers</a></li>
                                        <li><a href="contact">Contact Us</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div class="col-xl-4 col-lg-6 col-md-6">
                                <div class="footer-widget-items">
                                    <h2 class="gb-footer__heading">Contact Us</h2>
                                    <p class="gb-footer__desc gb-mb-2">
                                        ${esc(config.address)}
                                    </p>
                                    <p class="gb-footer__contact-row">
                                        <a href="mailto:${config.email}" class="gb-footer__link"><i class="fa-regular fa-envelope me-2" aria-hidden="true"></i>${config.email}</a>
                                    </p>${hrEmailRow}${phoneRow}
                                    <div class="gb-footer__confidential">
                                        <i class="fa-regular fa-lock" aria-hidden="true"></i>
                                        <span>Your information is handled confidentially.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="gb-footer__bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
                            <p class="gb-m-0">&copy; 2026 <strong class="gb-text-white">${esc(BRAND)}</strong>. All Rights Reserved. <a href="privacy-notice" class="gb-footer__link gb-footer__privacy">Privacy Notice</a></p>
                            <p class="gb-m-0"><a href="contact#contact-form" class="gb-footer__link">${CONSULT_LABEL} &rarr;</a></p>
                        </div>
                    </div>
                </footer>`;
}

function getWhatsappHtml() {
  const wa = config.whatsappNumber
    ? `    <!-- Floating WhatsApp Enquiry Button -->
    <a href="https://wa.me/${config.whatsappNumber}?text=${WA_TEXT}" target="_blank" rel="noopener noreferrer" class="gb-whatsapp-float" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>`
    : "";
  // Phones (PDF section 17: "Keep the call and enquiry actions easy to reach"):
  // a fixed bottom bar with the two primary actions, shown below 992px only.
  const call = config.phone
    ? `\n        <a href="${telHref()}" class="gb-mobile-bar__btn gb-mobile-bar__btn--call"><i class="fa-regular fa-phone" aria-hidden="true"></i><span class="gb-mobile-bar__label">Call</span></a>`
    : "";
  const bar = `
    <!-- Mobile call & enquiry bar -->
    <nav class="gb-mobile-bar" aria-label="Quick contact">${call}
        <a href="contact#contact-form" class="gb-mobile-bar__btn gb-mobile-bar__btn--primary">${CONSULT_LABEL} <i class="fa-regular fa-arrow-right" aria-hidden="true"></i></a>
    </nav>`;
  return wa + bar;
}

function getContactCardsHtml() {
  const cleanPhone = config.phone ? config.phone.replace(/[^+\d]/g, "") : "";
  const waOrPhoneParts = [];
  if (config.whatsappNumber) {
    waOrPhoneParts.push(`<a href="https://wa.me/${config.whatsappNumber}?text=${WA_TEXT}" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>`);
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
                                    <span class="gbc-card__icon" aria-hidden="true"><i class="fa-regular fa-envelope"></i></span>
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
                                    <span class="gbc-card__icon" aria-hidden="true"><i class="fa-regular fa-location-dot"></i></span>
                                    <div class="gbc-card__body">
                                        <p class="gbc-card__label">Head Office (Ahmedabad)</p>
                                        <p class="gbc-card__value gb-u-63">${esc(config.address)}</p>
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

// Part B: fonts are self-hosted (assets/fonts). Drop Google Fonts and preload the two font files.
const FONT_PRELOAD =
  `<link rel="preload" href="assets/fonts/manrope-latin-var.woff2" as="font" type="font/woff2" crossorigin>
        <link rel="preload" href="assets/fonts/inter-latin-var.woff2" as="font" type="font/woff2" crossorigin>`;
function ensureLocalFonts(content) {
  content = content
    .replace(/[ \t]*<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\r?\n?/g, "")
    .replace(/[ \t]*<link rel="preload" href="assets\/fonts\/[^"]*"[^>]*>\r?\n?/g, "");
  return content.replace(
    /([ \t]*)(<link rel="stylesheet" href="assets\/(?:dist\/site\.min|css\/bootstrap\.min)\.css)/,
    (m, indent, link) => `${indent}${FONT_PRELOAD}\n${indent}${link}`
  );
}

// Part B: no loading screen (website guide: avoid excessive animation). Removes the
// preloader markup and the head script that only existed to drive it.
function removeLoaders(content) {
  return content
    .replace(/[ \t]*<script>\s*try \{\s*if \(sessionStorage\.getItem\("genie_is_menu_change"\)[\s\S]*?<\/script>\r?\n?/, "")
    .replace(/[ \t]*<!--\s*Geniebag Dual Loaders[\s\S]*?<!--\s*Geniebag Loaders End\s*-->\r?\n?/, "")
    .replace(/[ \t]*<!--\s*Loader 1:[^>]*-->\r?\n?/, "")
    .replace(/[ \t]*<div id="genie-initial-preloader"[\s\S]*?<div class="preloader-overlay"><\/div>\s*<\/div>\r?\n?/, "");
}

function ensureThemeCss(content) {
  if (/geniebag-theme\.css|site\.min\.css/.test(content)) return content;
  return content.replace(
    /(<link\s+rel="stylesheet"\s+href="assets\/css\/main\.css"[^>]*>)/i,
    '$1\n        <link rel="stylesheet" href="assets/css/geniebag-theme.css">'
  );
}

// Part C (C2): sharing-preview and browser tags on every page. Idempotent: removes and re-adds.
function ensureMetaExtras(content) {
  // Part C (speed): favicon.svg is a 156 KB embedded PNG; the 32px/16px PNG favicons (2 KB) are used instead.
  content = content.replace(/[ \t]*<link rel="icon" type="image\/svg\+xml" href="assets\/img\/favicon\.svg">\r?\n?/g, "");
  content = content.replace(
    /[ \t]*<meta (?:property="og:(?:locale|image:width|image:height|image:alt)"|name="theme-color")[^>]*>\r?\n?/g,
    ""
  );
  const extras = [
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(BRAND)}: People. Processes. Performance.">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta name="theme-color" content="#14263D">`,
  ];
  return content.replace(/([ \t]*)(<meta property="og:image" [^>]*>)/, (m, indent, tag) => `${indent}${tag}\n${extras.map((e) => indent + e).join("\n")}`);
}

// Part C (C4): structured data (JSON-LD), PDF section 18: "appropriate organisation/service
// structured data". Built from site-config, data/site-content.js and each page's own head and
// visible breadcrumb, so it always matches what visitors see. Idempotent.
const JSONLD_START = "<!-- GB:JSONLD:START -->";
const JSONLD_END = "<!-- GB:JSONLD:END -->";
function decodeEntities(t) {
  return String(t)
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ndash;/g, "–")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}
function pageUrl(file) {
  const slugName = file === "index.html" ? "" : file.replace(/\.html$/, "");
  return `${config.siteUrl}/${slugName}`;
}
function ensureJsonLd(html, file) {
  const re = new RegExp(`\\s*${JSONLD_START}[\\s\\S]*?${JSONLD_END}`);
  html = html.replace(re, "");
  if (file === "404.html") return html; // not indexed

  const SITE = config.siteUrl;
  const orgId = `${SITE}/#organization`;
  const siteId = `${SITE}/#website`;
  const url = pageUrl(file);
  const title = decodeEntities((html.match(/<title>([^<]*)<\/title>/) || [])[1] || BRAND);
  const description = decodeEntities((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  const gp = content.globalPresence;
  const areaServed = [
    "India",
    ...gp.regions.flatMap((r) => r.countries || []),
  ].map((name) => ({ "@type": "Country", name }));

  const org = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: BRAND,
    alternateName: "Geniebag",
    url: `${SITE}/`,
    logo: `${SITE}/${config.logo}`,
    image: `${SITE}/assets/img/og-image.jpg`,
    description: content.home.sub,
    slogan: content.brand.tagline,
    email: config.email,
    telephone: config.phone.replace(/\s+/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "304, Aniket Complex, Above Metro Showroom, Opposite Jain Derasar, Girish Coldrink Cross Road, C.G. Road",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380009",
      addressCountry: "IN",
    },
    areaServed,
    ...(config.linkedinUrl ? { sameAs: [config.linkedinUrl] } : {}),
  };
  const website = { "@type": "WebSite", "@id": siteId, url: `${SITE}/`, name: BRAND, publisher: { "@id": orgId }, inLanguage: "en-IN" };

  // Breadcrumb from the page's visible breadcrumb navigation
  const navBlock = (html.match(/<nav aria-label="Breadcrumb">([\s\S]*?)<\/nav>/) || [])[1] || "";
  const crumbs = [];
  for (const m of navBlock.matchAll(/<a href="([^"]*)">([^<]*)<\/a>|<li aria-current="page">([^<]*)<\/li>/g)) {
    if (m[1] !== undefined) crumbs.push({ name: decodeEntities(m[2].trim()), url: m[1] === "/" ? `${SITE}/` : `${SITE}/${m[1].replace(/^\//, "")}` });
    else crumbs.push({ name: decodeEntities(m[3].trim()), url });
  }
  const breadcrumb = crumbs.length
    ? {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
      }
    : null;

  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": siteId },
    about: { "@id": orgId },
    inLanguage: "en-IN",
    ...(breadcrumb ? { breadcrumb: { "@id": breadcrumb["@id"] } } : {}),
  };

  const graph = [org, website, webpage];
  if (breadcrumb) graph.push(breadcrumb);
  const svc = SERVICES.find((s) => `${s.slug}.html` === file);
  if (svc) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: svc.title,
      description: svc.description,
      serviceType: svc.nav,
      url,
      provider: { "@id": orgId },
      areaServed,
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/<\//g, "<\\/");
  const block = `\n        ${JSONLD_START}\n        <script type="application/ld+json">\n${json}\n        </script>\n        ${JSONLD_END}`;
  return html.replace(/\s*<\/head>/, `${block}\n    </head>`);
}

// Page-specific blocks (only the hand-written contact page needs them)
function applyPageBlocks(file, html) {
  if (!config.phone && !config.whatsappNumber) {
    html = html.replace(/<li[^>]*>\s*<div class="gbc-card">[\s\S]*?WhatsApp &amp; Click to Call[\s\S]*?<\/li>/gi, "");
  }
  if (file === "contact.html") {
    html = replaceOrInsertMarker(
      html,
      "SERVICE_OPTIONS",
      SERVICES.map(
        (sv) => `                                                <option value="${esc(sv.title)}" data-slug="${sv.slug}">${esc(sv.title)}</option>`
      ).join("\n")
    );
    html = replaceOrInsertMarker(
      html,
      "SERVICE_LINKS",
      SERVICES.map(
        (sv) => `                                        <li><a href="${sv.slug}"><i class="fa-regular fa-arrow-right" aria-hidden="true"></i>${esc(sv.nav)}</a></li>`
      ).join("\n")
    );
    html = replaceOrInsertMarker(html, "CONTACT_CARDS", getContactCardsHtml(), /<ul class="gbc-info"[\s\S]*?<\/ul>/i);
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
  html = ensureLocalFonts(html);
  html = removeLoaders(html);
  html = ensureMetaExtras(html);
  html = replaceOrInsertMarker(html, "SKIP", getSkipHtml(), /(<body[^>]*>)/i);
  html = replaceOrInsertMarker(
    html,
    "OFFCANVAS",
    getOffcanvasHtml(),
    /\s*<!--\s*Offcanvas Area Start\s*-->[\s\S]*?<div class="offcanvas__overlay"><\/div>/i
  );
  html = replaceOrInsertMarker(html, "HEADER", getHeaderHtml(page.active), /\s*<!--\s*Header Section Start\s*-->[\s\S]*?<\/header>/i);
  html = replaceOrInsertMarker(html, "CTA", getCtaHtml(page.ctaTitle), /\s*<!--\s*Closing Call to Action Banner[\s\S]*?<\/section>/i);
  html = replaceOrInsertMarker(html, "FOOTER", getFooterHtml(), /\s*<!--\s*Footer Section Start\s*-->[\s\S]*?<\/footer>/i);
  html = replaceOrInsertMarker(html, "WHATSAPP", getWhatsappHtml(), /\s*<!--\s*Floating WhatsApp Enquiry Button\s*-->[\s\S]*?<\/a>/i);

  html = applyPageBlocks(page.file, html);
  html = ensureJsonLd(html, page.file);

  fs.writeFileSync(filePath, html, "utf8");
  console.log(`Synced: ${page.file}`);
}

// Sitemap: every live page, with last-modified dates (PDF section 18: "a sitemap")
const SITE = config.siteUrl;
const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = [
  { loc: `${SITE}/`, prio: "1.0" },
  { loc: `${SITE}/about`, prio: "0.8" },
  { loc: `${SITE}/service`, prio: "0.9" },
  ...SERVICES.map((s) => ({ loc: `${SITE}/${s.slug}`, prio: "0.9" })),
  { loc: `${SITE}/industries`, prio: "0.8" },
  { loc: `${SITE}/global-presence`, prio: "0.8" },
  { loc: `${SITE}/clients`, prio: "0.7" },
  { loc: `${SITE}/careers`, prio: "0.7" },
  { loc: `${SITE}/contact`, prio: "0.9" },
  ...EXTRA_SITEMAP_PAGES.map((p) => ({ loc: `${SITE}/${p.slug}`, prio: p.prio })),
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
  .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.prio}</priority>\n  </url>`)
  .join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, "utf8");

// Permanent redirects for retired pages (Vercel). _redirects and .htaccess carry the same list.
const vercelPath = path.join(ROOT, "vercel.json");
const vercelCfg = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
vercelCfg.redirects = REDIRECTS.map((r) => ({ source: r.from, destination: r.to, permanent: true }));
fs.writeFileSync(vercelPath, JSON.stringify(vercelCfg, null, 2) + "\n", "utf8");
console.log(`Updated sitemap.xml (${sitemapUrls.length} pages), robots.txt and vercel.json (${REDIRECTS.length} redirects)`);
