const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { PurgeCSS } = require("purgecss");
const esbuild = require("esbuild");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "assets", "dist");
fs.mkdirSync(DIST, { recursive: true });

const HTML_FILES = [
  "index.html",
  "about.html",
  "service.html",
  "service-details.html",
  "case-studies.html",
  "faq.html",
  "contact.html",
  "404.html",
].map((f) => path.join(ROOT, f));

const BASE_CSS = [
  "assets/css/bootstrap.min.css",
  "assets/css/all.min.css",
  "assets/css/animate.css",
  "assets/css/meanmenu.css",
  "assets/css/swiper-bundle.min.css",
  "assets/css/main.css",
  "assets/css/legacy-sections.css",
];

const PAGE_CSS = [
  "assets/css/home-v2.css",
  "assets/css/about-v2.css",
  "assets/css/services-v2.css",
  "assets/css/case-studies-v2.css",
  "assets/css/faq-v2.css",
  "assets/css/contact.css",
];

const CORE_JS = [
  "assets/js/jquery-3.7.1.min.js",
  "assets/js/bootstrap.bundle.min.js",
  "assets/js/gsap.min.js",
  "assets/js/ScrollTrigger.min.js",
  "assets/js/ScrollSmoother.min.js",
  "assets/js/SplitText.min.js",
  "assets/js/swiper-bundle.min.js",
  "assets/js/jquery.meanmenu.min.js",
  "assets/js/main.js",
];

async function run() {
  // 1. Purge unused CSS from vendor/legacy sheets
  const contentSources = [
    ...HTML_FILES.map((f) => ({ raw: fs.readFileSync(f, "utf8"), extension: "html" })),
    ...["assets/js/main.js", "assets/js/about.js", "assets/js/contact.js"].map((f) => ({
      raw: fs.readFileSync(path.join(ROOT, f), "utf8"),
      extension: "js",
    })),
  ];

  const purgeRes = await new PurgeCSS().purge({
    content: contentSources,
    defaultExtractor: (content) => content.match(/[A-Za-z0-9_-]+/g) || [],
    css: BASE_CSS.map((f) => ({ raw: fs.readFileSync(path.join(ROOT, f), "utf8") })),
    safelist: {
      standard: [
        "sticky",
        "info-open",
        "overlay-open",
        "active",
        "active-block",
        "current",
        "show",
        "open",
        "opened",
        "collapsed",
        "collapsing",
        "fade",
        "wow",
        "mean-container",
        "mean-bar",
        "mean-nav",
        "mean-reveal",
        "mean-expand",
      ],
      deep: [
        /^is-/,
        /^swiper-/,
        /^mean-/,
        /^fadeIn/,
        /^animate__/,
        /^gb-/,
        /^gbc-/,
        /^gba-/,
        /^gbh-/,
        /^fa-/,
        /^col-/,
        /^d-/,
        /^flex-/,
        /^gap-/,
        /^justify-/,
        /^align-/,
        /^mt-/,
        /^mb-/,
        /^ms-/,
        /^me-/,
        /^py-/,
      ],
    },
  });

  let purgedCombined = purgeRes.map((r) => r.css).join("\n");
  // Fix relative font/image paths when moved from assets/css/ or root HTML to assets/dist/
  purgedCombined = purgedCombined
    .replace(/\.\.\/webfonts\//g, "../webfonts/")
    .replace(/url\((['"]?)assets\/img\//gi, "url($1../img/")
    .replace(/font-display:\s*block/gi, "font-display: swap");

  const themeCss = fs.readFileSync(path.join(ROOT, "assets/css/geniebag-theme.css"), "utf8");
  const rawSiteCss = purgedCombined + "\n" + themeCss;
  const minSiteCss = esbuild.transformSync(rawSiteCss, { loader: "css", minify: true }).code;
  fs.writeFileSync(path.join(DIST, "site.min.css"), minSiteCss, "utf8");
  console.log(`Built assets/dist/site.min.css (${(minSiteCss.length / 1024).toFixed(1)} KB)`);

  // 2. Minify page-specific CSS
  for (const rel of PAGE_CSS) {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const min = esbuild.transformSync(src, { loader: "css", minify: true }).code;
    const outName = path.basename(rel, ".css") + ".min.css";
    fs.writeFileSync(path.join(DIST, outName), min, "utf8");
    console.log(`Built assets/dist/${outName} (${(min.length / 1024).toFixed(1)} KB)`);
  }

  // 3. Bundle & minify Core JS
  const coreRaw = CORE_JS.map((rel) => fs.readFileSync(path.join(ROOT, rel), "utf8")).join(";\n");
  const coreMin = esbuild.transformSync(coreRaw, { loader: "js", minify: true }).code;
  fs.writeFileSync(path.join(DIST, "core.min.js"), coreMin, "utf8");
  console.log(`Built assets/dist/core.min.js (${(coreMin.length / 1024).toFixed(1)} KB)`);

  // 4. Minify page-specific JS
  for (const jsFile of ["assets/js/about.js", "assets/js/contact.js", "assets/js/jquery.waypoints.js", "assets/js/jquery.counterup.min.js"]) {
    const src = fs.readFileSync(path.join(ROOT, jsFile), "utf8");
    const min = esbuild.transformSync(src, { loader: "js", minify: true }).code;
    const outName = path.basename(jsFile, ".js").replace(/\.min$/, "") + ".min.js";
    fs.writeFileSync(path.join(DIST, outName), min, "utf8");
  }

  // 5. Update HTML files to reference assets/dist/ (preserving source files)
  for (const htmlPath of HTML_FILES) {
    let html = fs.readFileSync(htmlPath, "utf8");

    // Drop version stamps from the previous build so the exact-string
    // replacements below still match; fresh stamps are added in step 6.
    html = html.replace(/(assets\/dist\/[\w.-]+\.(?:css|js))\?v=[a-f0-9]+/g, "$1");

    // Replace CSS stack with site.min.css + page-specific .min.css
    const cssLinks = [
      'assets/css/bootstrap.min.css',
      'assets/css/all.min.css',
      'assets/css/animate.css',
      'assets/css/meanmenu.css',
      'assets/css/swiper-bundle.min.css',
      'assets/css/main.css',
      'assets/css/legacy-sections.css',
      'assets/css/geniebag-theme.css',
    ];
    for (const c of cssLinks) {
      const re = new RegExp(`\\s*<link\\s+rel="stylesheet"\\s+href="${c.replace(/\./g, "\\.")}"[^>]*>`, "gi");
      if (c === "assets/css/geniebag-theme.css") {
        html = html.replace(re, '\n        <link rel="stylesheet" href="assets/dist/site.min.css">');
      } else {
        html = html.replace(re, "");
      }
    }
    for (const p of PAGE_CSS) {
      const outName = path.basename(p, ".css") + ".min.css";
      html = html.replace(p, `assets/dist/${outName}`);
    }

    // Replace Core JS stack with assets/dist/core.min.js (ensure core.min.js loads before page-specific scripts)
    for (const j of CORE_JS) {
      const re = new RegExp(`\\s*<script\\s+src="${j.replace(/\./g, "\\.")}"[^>]*><\\/script>`, "gi");
      if (j === "assets/js/main.js") {
        html = html.replace(re, '\n        <script src="assets/dist/core.min.js" defer></script>');
      } else {
        html = html.replace(re, "");
      }
    }
    html = html
      .replace(/\s*<script\s+src="assets\/(?:js|dist)\/jquery\.waypoints(?:\.min)?\.js"[^>]*><\/script>/gi, "")
      .replace(/\s*<script\s+src="assets\/(?:js|dist)\/jquery\.counterup(?:\.min)?\.js"[^>]*><\/script>/gi, "");
    if (path.basename(htmlPath) === "index.html") {
      html = html.replace(
        '<script src="assets/dist/core.min.js" defer></script>',
        '<script src="assets/dist/core.min.js" defer></script>\n        <script src="assets/dist/jquery.waypoints.min.js" defer></script>\n        <script src="assets/dist/jquery.counterup.min.js" defer></script>'
      );
    }
    html = html
      .replace("assets/js/about.js", "assets/dist/about.min.js")
      .replace("assets/js/contact.js", "assets/dist/contact.min.js");

    fs.writeFileSync(htmlPath, html, "utf8");
  }
  console.log("Updated HTML files to use assets/dist/*.min.{css,js}");

  // 6. Cache-busting: stamp every assets/dist link with a short content hash
  //    (e.g. site.min.css?v=3f9a2c1b). vercel.json caches /assets/dist for a
  //    year as "immutable", so without a changing URL browsers (especially on
  //    phones) keep serving the old CSS/JS until a hard refresh. The hash only
  //    changes when the file's content changes, so unchanged files stay cached.
  const hashes = {};
  for (const name of fs.readdirSync(DIST)) {
    if (!/\.(css|js)$/.test(name)) continue;
    hashes[name] = crypto.createHash("md5").update(fs.readFileSync(path.join(DIST, name))).digest("hex").slice(0, 10);
  }
  for (const htmlPath of HTML_FILES) {
    const before = fs.readFileSync(htmlPath, "utf8");
    const after = before.replace(/assets\/dist\/([\w.-]+\.(?:css|js))(?:\?v=[a-f0-9]+)?/g, (m, name) =>
      hashes[name] ? `assets/dist/${name}?v=${hashes[name]}` : m
    );
    if (after !== before) fs.writeFileSync(htmlPath, after, "utf8");
  }
  console.log(`Versioned ${Object.keys(hashes).length} dist assets (cache-busting ?v=<hash>)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
