const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { PurgeCSS } = require("purgecss");
const esbuild = require("esbuild");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "assets", "dist");
fs.mkdirSync(DIST, { recursive: true });

const { services } = require("../data/site-content");
const HTML_FILES = [
  "index.html",
  "about.html",
  "service.html",
  ...services.map((s) => `${s.slug}.html`),
  "industries.html",
  "global-presence.html",
  "clients.html",
  "careers.html",
  "contact.html",
  "privacy-notice.html",
  "404.html",
].map((f) => path.join(ROOT, f));

// animate.css removed (Part C speed): the scroll reveal uses its own gbReveal* keyframes in geniebag-theme.css
const BASE_CSS = [
  "assets/css/bootstrap.min.css",
  "assets/css/all.min.css",
  "assets/css/meanmenu.css",
  "assets/css/main.css",
  "assets/css/legacy-sections.css",
];

// Only stylesheets a page actually links (home-v2, about-v2 and services-v2 served the old pages)
const PAGE_CSS = [
  "assets/css/contact.css",
  "assets/css/pages-v3.css",
];

const CORE_JS = [
  // Part C (speed): Bootstrap JS, GSAP (+ScrollTrigger, SplitText) and Swiper removed;
  // no page uses sliders, Bootstrap components or GSAP effects after Part B.
  "assets/js/jquery-3.7.1.min.js",
  "assets/js/jquery.meanmenu.min.js",
  "assets/js/main.js",
];

async function run() {
  // 1. Purge unused CSS from vendor/legacy sheets
  const contentSources = [
    ...HTML_FILES.map((f) => ({ raw: fs.readFileSync(f, "utf8"), extension: "html" })),
    ...["assets/js/main.js", "assets/js/contact.js", "assets/js/jquery.meanmenu.min.js"].map((f) => ({
      raw: fs.readFileSync(path.join(ROOT, f), "utf8"),
      extension: "js",
    })),
  ];

  // Part C (speed): purge the vendor CSS and the theme against the real pages and scripts.
  // Only classes that scripts build at runtime are whitelisted; everything else must
  // appear in a page or script to be kept.
  const purgeRes = await new PurgeCSS().purge({
    content: contentSources,
    defaultExtractor: (content) => content.match(/[A-Za-z0-9_-]+/g) || [],
    css: [...BASE_CSS, "assets/css/geniebag-theme.css"].map((f) => ({ raw: fs.readFileSync(path.join(ROOT, f), "utf8") })),
    safelist: {
      standard: [
        "sticky", "info-open", "overlay-open", "active", "show", "open", "locked", "gb-menu-open",
        "wow", "animated", "gb-rv-play", "gb-rv-done",
        // meanmenu plugin (mobile menu) state classes
        "mean-container", "mean-bar", "mean-nav", "mean-expand", "mean-clicked", "mean-last", "mean-remove",
        "meanmenu-reveal", "meanclose", "dropdown-opened",
      ],
      deep: [/^is-/, /^gb-rv-/, /^mean/],
    },
  });

  let purgedCombined = purgeRes.map((r) => r.css).join("\n");
  // Fix relative font/image paths when moved from assets/css/ or root HTML to assets/dist/
  purgedCombined = purgedCombined
    .replace(/\.\.\/webfonts\//g, "../webfonts/")
    .replace(/url\((['"]?)assets\/img\//gi, "url($1../img/")
    .replace(/font-display:\s*block/gi, "font-display: swap");

  const rawSiteCss = purgedCombined; // the theme is purged together with the vendor CSS (it comes last, so it still wins)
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

  // 2b. Part C (speed): icon-font subsets. The full Font Awesome fonts are ~450 KB; the site
  // uses ~50 icons. Collect every icon code the built CSS uses and keep only those glyphs.
  // File names carry a content hash because /assets/dist is cached for a year.
  {
    const subsetFont = require("subset-font");
    const distCss = ["site.min.css", ...PAGE_CSS.map((p) => path.basename(p, ".css") + ".min.css")]
      .map((f) => fs.readFileSync(path.join(DIST, f), "utf8"))
      .join("\n");
    // Every character any CSS `content` value can draw: hex escapes ("\f095") and plain
    // characters (Font Awesome draws some icons, e.g. fa-plus, as a literal "+").
    const codes = new Set();
    for (const m of distCss.matchAll(/content:\s*"((?:[^"\\]|\\.)*)"/g)) {
      const value = m[1].replace(/\\([0-9a-fA-F]{1,6})\s?/g, (x, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/\\(.)/g, "$1");
      for (const ch of value) codes.add(ch.codePointAt(0));
    }
    for (const m of distCss.matchAll(/--fa:\s*"((?:[^"\\]|\\.)*)"/g)) {
      const value = m[1].replace(/\\([0-9a-fA-F]{1,6})\s?/g, (x, hex) => String.fromCodePoint(parseInt(hex, 16)));
      for (const ch of value) codes.add(ch.codePointAt(0));
    }
    const text = String.fromCodePoint(...codes);
    for (const f of fs.readdirSync(DIST)) if (/^fa-(regular|brands)-400\.[a-f0-9]+\.woff2$/.test(f)) fs.unlinkSync(path.join(DIST, f));
    let siteCss = fs.readFileSync(path.join(DIST, "site.min.css"), "utf8");
    for (const face of ["regular", "brands"]) {
      const src = path.join(ROOT, "assets/webfonts", `fa-${face}-400.woff2`);
      const out = await subsetFont(fs.readFileSync(src), text, { targetFormat: "woff2" });
      const name = `fa-${face}-400.${crypto.createHash("md5").update(out).digest("hex").slice(0, 10)}.woff2`;
      fs.writeFileSync(path.join(DIST, name), out);
      // Point every @font-face that used the full font at the subset (woff2 is supported by all target browsers)
      siteCss = siteCss.replace(
        new RegExp(`url\\(\\.\\./webfonts/fa-${face}-400\\.woff2\\) format\\("woff2"\\),url\\(\\.\\./webfonts/fa-${face}-400\\.ttf\\) format\\("truetype"\\)`, "g"),
        `url(${name}) format("woff2")`
      );
      console.log(`Built assets/dist/${name} (${(out.length / 1024).toFixed(1)} KB, ${codes.size} icon codes)`);
    }
    fs.writeFileSync(path.join(DIST, "site.min.css"), siteCss, "utf8");
  }

  // 3. Bundle & minify Core JS
  const coreRaw = CORE_JS.map((rel) => fs.readFileSync(path.join(ROOT, rel), "utf8")).join(";\n");
  const coreMin = esbuild.transformSync(coreRaw, { loader: "js", minify: true }).code;
  fs.writeFileSync(path.join(DIST, "core.min.js"), coreMin, "utf8");
  console.log(`Built assets/dist/core.min.js (${(coreMin.length / 1024).toFixed(1)} KB)`);

  // 4. Minify page-specific JS
  for (const jsFile of ["assets/js/contact.js"]) {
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
    for (const j of [...CORE_JS, "assets/js/bootstrap.bundle.min.js", "assets/js/gsap.min.js", "assets/js/ScrollTrigger.min.js", "assets/js/SplitText.min.js", "assets/js/swiper-bundle.min.js"]) {
      const re = new RegExp(`\\s*<script\\s+src="${j.replace(/\./g, "\\.")}"[^>]*><\\/script>`, "gi");
      if (j === "assets/js/main.js") {
        html = html.replace(re, '\n        <script src="assets/dist/core.min.js" defer></script>');
      } else {
        html = html.replace(re, "");
      }
    }
    // Part C (speed): the old counter animation (waypoints + counterup) is no longer used;
    // the homepage stats are plain text.
    html = html
      .replace(/\s*<script\s+src="assets\/(?:js|dist)\/jquery\.waypoints(?:\.min)?\.js[^"]*"[^>]*><\/script>/gi, "")
      .replace(/\s*<script\s+src="assets\/(?:js|dist)\/jquery\.counterup(?:\.min)?\.js[^"]*"[^>]*><\/script>/gi, "");
    html = html.replace("assets/js/contact.js", "assets/dist/contact.min.js");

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
