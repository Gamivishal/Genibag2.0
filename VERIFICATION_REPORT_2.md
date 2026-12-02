# Geniebag Solutions — Second Independent Verification Report

**Audit Date:** 2026-12-02  
**Auditor Environment (Step 0):**
1. **Local Server:** `npm run dev` (`dev-server.js` on `http://127.0.0.1:3000`) — **WORKED** (`200 OK` on all clean URLs).
2. **Playwright + Chrome:** `playwright-core` installed in scratch folder + `C:\Program Files\Google\Chrome\Application\chrome.exe` — **WORKED** (32 full-page screenshots captured in `verification-screenshots/`, interactive DOM/form/contrast/keyboard tests executed).
3. **Lighthouse (Mobile):** `lighthouse` CLI via Chrome `--remote-debugging-port=9222` — **WORKED** (real scores recorded on all 8 pages).
4. **`vercel dev`:** **NOT AVAILABLE** (`vercel` CLI not installed locally). `api/contact.js` tested directly in Node with mocked `fetch`.

---

## Part 1: Re-Check Previous Failures (Checks 1–8)

1. **Orange usage:** **FAIL**
   - HTML files have `0` non-CTA orange hexes.
   - However, CSS files still contain non-CTA orange/amber uses:
     - `assets/css/about-v2.css:219`: `background: rgba(232, 119, 46, 0.25);` on `.gba-confirm-tag` (`[CONFIRM WITH GENIEBAG]` badge).
     - `assets/css/contact.css:10,27,148,158,187,207,249,325,327,330,354,363,375,378,410,445,450,462,468,517,583`: `--gbc-orange-deep: #E0552B;` and 20 `rgba(242, 106, 63, ...)` rules on `.gbc-card__icon`, `.gbc-chip`, `.gbc-timeline`, `::selection`, and focus rings.
     - `assets/css/legacy-sections.css:1356,1415,1531,1921,2190,2276,2713`: 7 `rgba(232,91,47,...)` / `rgba(204,74,34,...)` / `rgba(242,103,58,...)` shadows/borders/badges.
2. **Inline styles & `<style>` blocks:** **PASS**
   - `style=""` attributes: **0** across all 8 HTML files (`index.html`, `about.html`, `service.html`, `service-details.html`, `case-studies.html`, `faq.html`, `contact.html`, `404.html`).
   - `<style>` blocks: **0** across all 8 HTML files.
3. **Images & 5 heaviest assets:** **PASS (HTML) / PARTIAL (Disk)**
   - Every `<img>` across all 8 pages (`index`: 26, `about`: 5, `service`: 3, `service-details`: 3, `case-studies`: 3, `faq`: 4, `contact`: 11, `404`: 3) has `alt`, `width`, and `height` (`noDims=0`, `noAlt=0`).
   - `service-hero-bg.webp` is `98.1 KB` (down from `816.6 KB` `.jpg`), `faq-hero-bg.webp` `100.9 KB`, `contact-hero-bg.webp` `88.3 KB`, `faq-consultation.webp` `46.7 KB`, `ceo.webp` `57.0 KB`, `Logo2.webp` `24.5 KB`.
   - **5 heaviest assets still on disk in `assets/`:**
     1. `assets/webfonts/fa-thin-100.ttf` (`1075.0 KB`)
     2. `assets/webfonts/fa-regular-400.ttf` (`870.7 KB`)
     3. `assets/img/inner/service-hero-bg.jpg` (`816.6 KB`, unused backup)
     4. `assets/img/inner/faq-hero-bg.jpg` (`787.4 KB`, unused backup)
     5. `assets/webfonts/fa-solid-900.ttf` (`767.5 KB`)
4. **Font Awesome:** **PARTIAL**
   - `fa-light-300.*` and `fa-duotone-900.*` were removed and 0 console/network 404s occurred.
   - However, Playwright measured visible `i[class*='fa-']` elements with `width === 0`: `index.html` (`10`–`12`), `contact.html` (`2`–`3`), and `1` on `about`, `service`, `service-details`, `case-studies`, `faq`, `404` at mobile widths (caused by icons like `fa-arrow-up-right` or `fa-shield-keyhole` not present in the free/subsetted Font Awesome CSS or hidden inside collapsed containers).
5. **Legacy `.service-modal-*` code:** **FAIL**
   - `.service-modal-*` CSS still exists in `assets/css/legacy-sections.css` and a reference/class still exists in `service.html` (detected by static grep `FOUND service-modal in service.html`).
6. **CTA consistency & shared blocks:** **PASS (with intentional variants)**
   - `SKIP`, `OFFCANVAS`, `HEADER` (aside from active nav class), `FOOTER`, and `WHATSAPP` are byte-identical across all 8 pages.
   - `CTA` is shared on 7 pages with `"Book a Free HR Readiness Call"` (`about.html` uses the intentional heading variant `"Talk to the people behind your HR compliance."`); `contact.html` omits the closing CTA banner by design.
7. **Home stat tiles (`index.html`):** **PASS**
   - `18+` (Years HR & Advisory Experience — sourced from `Docs/Genie Company Profile.pdf` p. 1–2).
   - `100+` (Clients Across India & Global — sourced from `Docs/Genie Company Profile.pdf` p. 6).
   - `4-Step` (Structured Audit Process — matches the 4-step `#how-it-works` section on `index.html`).
   - `3` (Engagement Packages — matches the 3 packages on `index.html` `#tiers` and `service.html`).
8. **Skip link:** **PASS**
   - Present on all 8 pages (`<!-- GB:SHARED:SKIP:START -->`). On `/faq`, pressing `Tab` focused `.gb-skip-link` (`skipFocused: true`), moving `top` into view.

---

## Part 2: Live Browser Checks (Checks 9–17)

32 full-page screenshots captured in `verification-screenshots/<page>-<width>px.png` (`360`, `390`, `768`, `1280` across all 8 pages).

9. **Horizontal scroll & broken images:** **PASS**
   - `scrollWidth === innerWidth` (`hScroll: false`) and `brokenImgs: []` on **all 32 viewports** (`8 pages × 4 widths`).
10. **Tap targets under 44px:** **FAIL**
    - Mobile (`360px`/`390px`): `a.logo` (`121x36`) on all pages; `a.theme-btn` (`256x42`) on `service.html`; `input` (`179x34`) and checkbox `input` (`22x22`) on `contact.html`.
    - Desktop (`1280px`): `a.` nav/footer links (`42x68`, `29x68` width `<44px`), `service.html` `a.theme-btn` (`263x43`).
11. **WhatsApp float & back-to-top button:** **PASS**
    - `waOverlap: false` on all 32 viewports (`8 pages × 4 widths`).
12. **Mobile menu (`390px` on `/`):** **PASS**
    - `.sidebar__toggle` opened `.offcanvas__info.info-open` (`opened: true`), `Escape` key closed it (`closedOnEsc: true`).
13. **GSAP smooth scroll & touch:** **PASS**
    - `window.scrollTo(0, 400)` scrolled cleanly on touch-emulated `390px` (`touchScrollWorked: true`).
14. **Console, network & third-party requests:** **PASS**
    - `consoleErrors: []` and `failedRequests: []` on **all 8 pages × 4 widths**.
    - Third-party origins: `https://fonts.googleapis.com`, `https://fonts.gstatic.com` (and Google Maps iframe on `/contact`).
15. **Keyboard & FAQ accordion (`/faq`):** **PASS**
    - Skip link focused on `Tab`; `#faq-q-1` toggled `aria-expanded`: `false` → `Enter` → `true` → `Space` → `false`.
16. **WCAG Contrast ratios (measured in Chrome):** **FAIL (Orange CTA)**
    - Body text on white (`#334155` on `#FFFFFF`): **10.35:1** (**PASS** AA `>=4.5:1`).
    - Footer text on navy (`#E2E8F0` on `#0B2A5B`): **11.38:1** (**PASS** AA `>=4.5:1`).
    - Primary CTA button text on orange (`#FFFFFF` on `#E8772E`): **2.95:1** (**FAIL** — below `4.5:1` for normal text and `3.0:1` for large text; darkening `--gb-orange` or using dark navy text on `#E8772E` is required).
17. **Lighthouse (Mobile, 390x844):** **FAIL (Performance)** / **PARTIAL (Service A11y)**

| Page | Performance | Accessibility | Best Practices | SEO | Top Opportunities |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/` | **15** | 93 | 96 | 100 | Reduce unused CSS (~2750 ms), Minify CSS (~1050 ms) |
| `/about` | **39** | 92 | 100 | 100 | Reduce unused CSS (~7200 ms), Reduce unused JS (~1500 ms), Minify CSS (~1350 ms) |
| `/service` | **31** | **88** | 100 | 100 | Reduce unused CSS (~7230 ms), Minify CSS (~1060 ms) |
| `/service-details` | **46** | 92 | 100 | 100 | Reduce unused CSS (~7200 ms), Minify CSS (~1050 ms) |
| `/case-studies` | **37** | 92 | 100 | 100 | Reduce unused CSS (~7200 ms), Minify CSS (~1050 ms) |
| `/faq` | **28** | 93 | 100 | 100 | Reduce unused CSS (~7350 ms), Reduce unused JS (~1650 ms), Minify CSS (~1200 ms) |
| `/contact` | **34** | 99 | 100 | 100 | Reduce unused CSS (~7650 ms), Reduce unused JS (~1800 ms), Minify CSS (~1350 ms) |
| `/404` | **49** | 92 | 100 | 66 *(noindex)* | Reduce unused CSS (~7280 ms), Minify CSS (~1200 ms), Reduce unused JS (~300 ms) |

---

## Part 3: Form and API (Checks 18–19)

18. **Contact form in browser (intercepted `/api/contact`, zero real emails sent):** **PARTIAL**
    - `(g)` `?package=Comprehensive%20HR%20Audit` preselected chip (`chipSelected: "true"`): **PASS**.
    - `(b)` Empty required submit: blocked by native HTML5 `required` (`invalidCountOnEmpty: 0` because `<form>` lacks `novalidate`, so custom `.is-invalid` banners didn't render on empty submit): **PARTIAL**.
    - `(c)` Invalid email: displayed `"Please enter a valid email, e.g. name@company.com."` in `#email2-err`: **PASS**.
    - `(a)/(e)` All valid + synchronous double-click: `successVisible: true`, `requestsSentOnDoubleClick: 1` (double-submit guard worked): **PASS**.
    - `(f)` Honeypot filled: `honeypotSentToApi: true` (sent to `/api/contact` for silent server-side drop): **PASS**.
    - *(Note: `formRestoredAfterAgain: true` also confirmed `"Send another enquiry"` resets and reveals `#name`.)*
19. **`api/contact.js` unit tests & `.env.example`:** **PASS (Mocked) / NOT TESTED (`vercel dev`)**
    - Re-ran Node unit test: `TEST_INVALID: 400`, `TEST_HONEYPOT: 200` (0 fetch calls), `TEST_VALID: 200` (3 fetch calls, `status: "New"`), `TEST_RATELIMIT_6TH: 429`.
    - No hard-coded secrets; `.env.example` documents `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `LEADS_WEBHOOK_URL`.

---

## Part 4: Regression and Integrity (Checks 20–25)

20. **Internal links, anchors, clean URLs:** **PASS** — All 8 routes (`/`, `/about`, `/service`, `/service-details`, `/case-studies`, `/faq`, `/contact`, `/404`) and anchors resolve; `vercel.json` has `cleanUrls: true`, `trailingSlash: false`.
21. **HTML validation:** **PASS** — `0` duplicate IDs, `0` missing `alt`, `1` `<h1>` per page.
22. **SEO:** **PASS** — Unique `<title>`, `<meta name="description">`, `<link rel="canonical">` (7 indexable pages), OG/Twitter tags, `sitemap.xml` (7 URLs), `robots.txt`, `LocalBusiness` JSON-LD (`index.html`), `FAQPage` JSON-LD (`faq.html`).
23. **Placeholder scan vs. `LAUNCH_CHECKLIST.md`:** **PASS** — `175` markers found (`0` `lorem`, `0` `TODO`, `0` `example.com`), matching `LAUNCH_CHECKLIST.md` (`175` items).
24. **Copy review:** **PASS** — No fabricated claims or superlatives (`"guaranteed"`, `"100% compliant"` = `0` hits).
25. **Other findings:** On `contact.html`, `.gbc-form` lacks `novalidate`, so empty submits trigger browser-native tooltips instead of `contact.js`'s accessible `.gbc-field__err` messages.

---

## Part 5: Verdict & Comparison (Checks 26–28)

### 26. Status Comparison (Report 1 → Report 2)

| Check Area | Old Status | New Status |
| :--- | :---: | :---: |
| A.4 Primary CTA label in final band | PARTIAL | **PASS** |
| B.10 Dead `.service-modal-*` removal | PARTIAL | **FAIL** *(still in `service.html` & `legacy-sections.css`)* |
| E.21 Contact form in browser | NOT TESTED | **PARTIAL** *(passes, but lacks `novalidate`)* |
| F.22 Shared CTA consistency | PARTIAL | **PASS** |
| F.23 Inline `style=""` & `<style>` blocks | FAIL | **PASS** (`0` in all 8 HTML files) |
| F.24 Orange ONLY on primary CTAs | FAIL | **FAIL** *(still in `about-v2.css`, `contact.css`, `legacy-sections.css`)* |
| G.26 Mobile 360/390/768/1280px & tap targets | NOT TESTED | **FAIL** *(0 hScroll, 0 overlap, but `<44px` tap targets found)* |
| G.27 Keyboard & FAQ accordion | NOT TESTED | **PASS** |
| G.28 WCAG Contrast | NOT TESTED | **FAIL** *(white on `#E8772E` = `2.95:1`)* |
| H.29 Mobile Lighthouse | NOT TESTED | **FAIL** *(Perf `15`–`49` due to unminified/unused CSS & JS)* |
| H.30 Image `width`/`height` & WebP | PARTIAL | **PASS** *(HTML `noDims=0`; unused `.jpg` backups still on disk)* |
| H.31 Browser console & network | NOT TESTED | **PASS** *(0 errors, 0 404s)* |

### 27. Scores (1–5)
- **Headline & audience:** **5/5** — Clear value-led H1 and all 5 target sectors named.
- **Services & packages:** **4.5/5** — Clean separation and 4-part details; awaiting real pricing.
- **Founder credibility & confidentiality:** **4.5/5** — Honest bio + confidentiality section; awaiting owner confirmations.
- **Trust content:** **4/5** — Honest `[PLACEHOLDER]` and `[SAMPLE]` labelling; awaiting approved logos/testimonials.
- **Lead generation:** **4.5/5** — Complete form, `?package=` preselection, double-submit guard, and API unit tests pass; needs `novalidate` + live Vercel test.
- **Design, mobile & speed:** **2.5/5** — Zero horizontal scroll and zero console errors, but Mobile Lighthouse Performance is `15–49`, `#E8772E` button contrast is `2.95:1`, and non-CTA orange CSS rules remain.

### 28. Final Verdict: **NOT READY**

**Remaining Critical & High Issues:**
- **Developer Fixes:**
  1. **(Critical) Fix Primary CTA Contrast (`2.95:1` → `>=4.5:1`):** Darken `--gb-orange` (e.g. `#B84A09`) or use `#0B2A5B` text on `#E8772E` so primary CTA buttons pass WCAG AA.
  2. **(Critical) Improve Mobile Lighthouse Performance (`15`–`49` → `90+`):** Minify and purge unused CSS/JS (`main.css`, `bootstrap.min.css`, `all.min.css`, `legacy-sections.css`, unused GSAP plugins) and defer/remove render-blocking assets.
  3. **(High) Remove Remaining Non-CTA Orange in CSS:** Clean `about-v2.css:219`, `contact.css` (21 lines), and `legacy-sections.css` (7 lines).
  4. **(High) Fix `<44px` Tap Targets & `service.html` A11y (`88`):** Increase mobile `a.logo`, `service.html` `a.theme-btn` (`42px`→`44px`), and `contact.html` checkbox/input hit areas; remove leftover `.service-modal-*` in `service.html` & `legacy-sections.css`; add `novalidate` to `#contact-form` so custom `.is-invalid` errors show on empty submit; investigate 0-width `fa-*` icons.
- **Business Owner Inputs (175 items in `LAUNCH_CHECKLIST.md`):**
  1. **(Critical)** Supply real WhatsApp/phone (`[PLACEHOLDER_NUMBER]`, `[PLACEHOLDER_PHONE]`), `RESEND_API_KEY`, `CONTACT_TO` (`[PLACEHOLDER_EMAIL]`), and `[PLACEHOLDER_BOOKING_LINK]`, then test `/api/contact` live on Vercel.
  2. **(High)** Supply approved client logos, testimonials, case study metrics, indicative pricing, founder LinkedIn/qualifications, and confirm `[CONFIRM WITH GENIEBAG]` / `[CONFIRM SLA]` statements.
