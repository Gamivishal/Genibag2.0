# Part B — Visual Design Plan

Source: `Docs/Geniebag_Website_Content_and_Design_Guide.pdf`, sections 15–17 (Part B / Visual design system).
Scope: **how the site looks.** Colours, fonts, spacing, buttons, homepage layout, service page template, photos, icons, motion and accessibility. The text from Part A stays exactly as it is. Part C (SEO and publishing checklist) comes after.

---

## 1. What the PDF asks for vs. what the site has now

| Area | PDF (Part B) | Site now | Change |
|---|---|---|---|
| Main colour | Deep navy `#14263D` | Navy `#0B2A5B` (bluer) | Swap |
| Accent | Burnt orange `#B84D16`: buttons, emphasis, **links** | Orange `#E8772E` for buttons; **bright blue `#1D4ED8`** for links and the active menu item | Swap orange. Remove the blue completely; links become orange |
| Body text | Slate `#46566A` | `#334155` / `#475569` | Swap |
| Section background | Soft grey `#F4F6F8` | `#F8FAFC` | Swap |
| Colour balance | ~70% white/grey, 25% navy, 5% orange | Close, but the CTA band is bright blue | CTA band becomes navy |
| Heading font | **Manrope** 600–700 | Mona Sans 800 | Swap |
| Body font | **Inter** 400–500 | DM Sans | Swap |
| Font loading | Self-hosted WOFF2 | Google Fonts link on 18 pages | Self-host |
| H1 / H2 / H3 / body | 48–56 / 32–38 / 22–26 / 16–18px (mobile H1 34–40) | H1 up to 52px, weight 800 | Retune the scale |
| Content width | 1200–1280px, 12-column grid | Bootstrap 1320px | Cap at 1240px |
| Section padding | 72–96px desktop, 40–56px mobile | 80 / 48px | Small adjustment |
| Corner radius | 8–12px | Cards 12px, **buttons fully rounded (pill)** | Buttons become 8px |
| Buttons | Orange + white text; navy outline on white; white outline on navy; 44–48px tall | Similar, pill-shaped | Restyle |
| Header | Sticky, Services dropdown, "Request a Consultation" | Done in Part A | Restyle only |
| Hero | Navy, real team photo, restrained navy overlay, one strong hero, no fast animation | Navy gradient, no photo | Add photo slot |
| Icons | One consistent **thin-line** icon family | Font Awesome **solid** (filled) | Switch to Font Awesome Regular (outline) |
| Motion | Avoid excessive animation and autoplay | Loading screen (counts to 100%), smooth-scroll engine, scroll reveals | Cut back |
| Accessibility | WCAG AA, visible focus, alt text, labelled forms | Mostly done | Re-check after the colour change |

---

## 2. Approach: change the design tokens first

The site's look comes from shared variables at the top of `assets/css/geniebag-theme.css` (`--gb-navy`, `--gb-orange`, …), and the original template's variables in `assets/css/main.css` (`--theme`, `--header`, `--text`). Most of the site can be restyled by changing these tokens in one place. After that, I'll hunt down the hard-coded colours that ignore the tokens:

| File | Hard-coded colours |
|---|---|
| `legacy-sections.css` | 241 |
| `contact.css` | 81 |
| `geniebag-theme.css` | 69 |
| `services-v2.css` | 22 |

New and generated pages (`pages-v3.css`) already use tokens, so they'll update automatically.

---

## 3. Work, step by step

### B0 — Colour tokens
**Files:** `geniebag-theme.css` (`:root`), `main.css` (`:root` template tokens)

```
--gb-navy:        #14263D   (headers, hero, footer, headings)
--gb-navy-dark:   #0E1C2E   (hover / deeper navy, derived)
--gb-orange:      #B84D16   (primary buttons, links, emphasis)
--gb-orange-hover:#9C3F10   (darker on hover, derived)
--gb-text:        #46566A   (slate body text)
--gb-bg-soft:     #F4F6F8   (alternating sections, cards)
--gb-white:       #FFFFFF
--gb-blue-accent  → removed; every use becomes orange (links) or navy (active menu)
--theme / --header (template) → mapped to the tokens above
```

Contrast checks (calculated):

| Combination | Ratio | Result |
|---|---|---|
| White text on orange button | 5.11 | ✅ AA |
| Orange link on white | 5.11 | ✅ AA |
| Orange on soft grey | 4.72 | ✅ AA |
| Slate on white / on grey | 7.50 / 6.92 | ✅ |
| White on navy | 15.28 | ✅ |
| **Orange text on navy** | **2.99** | ❌ Fails |

**Rule from that last row:** never put orange *text* on navy. On navy backgrounds, use white text and white-outline buttons. An orange button with white text is still fine on navy, because its label is what needs to be readable.

### B1 — Typography
- Download **Manrope** (600, 700) and **Inter** (400, 500, 600) as WOFF2 into `assets/fonts/`.
- Load them with `@font-face`, using `font-display: swap`, and preload the two most-used files.
- Remove the Google Fonts link from all 18 pages. Do this in `scripts/build-pages.js` and `sync-shared.js` for the generated pages, and by hand for contact, FAQ, case studies and 404.
- Fallback font: `Arial, sans-serif`.
- Type scale:

  | Text | Desktop | Mobile |
  |---|---|---|
  | H1 | 52px, Manrope 700 | 36px |
  | H2 | 34px | 28px |
  | H3 | 22px | 20px |
  | Body | 17px, Inter 400, line height 1.6 | 16px |
  | Navigation | 15px, Inter 500 | — |

- **Sentence case:** turn the small all-caps labels ("WHY GENIEBAG", "CONTACT US", hero kicker) into normal sentence case, as the PDF says to avoid excessive all-caps.

### B2 — Layout and spacing
- Container max width 1240px (inside the PDF's 1200–1280px range), on Bootstrap's 12-column grid.
- Section padding: 88px on desktop, 64px on tablet, 48px on mobile.
- Grid gaps: 24–32px.
- Corner radius: 12px on cards, 8px on buttons and inputs.
- Thin `#E3E7EC` borders and very light shadows (only on hover).

### B3 — Buttons, links and header
| Element | Style |
|---|---|
| Primary button | Orange `#B84D16`, white text, 8px radius, 48px tall, darker orange on hover |
| Secondary on white | Navy outline, navy text; fills navy on hover |
| Secondary on navy | White outline, white text; fills white on hover |
| Text links | Orange, underlined on hover |
| Focus ring | 3px visible outline on every link, button, field and menu item |

- **Header:** white header. It turns navy when sticky, as it does now, but in the new navy. The active menu item is shown with a navy underline instead of blue.
- **Services dropdown:** restyled to match. The "Request a Consultation" button stays.
- **Closing CTA band:** changes from bright blue to navy.

### B4 — Homepage (PDF section 16 wireframe)
Order, following the wireframe:
**Hero → stats → seven service cards → industries → why Geniebag → global presence → client logos → enquiry CTA → footer.**

1. **Hero (text-only for now, as decided):**
   - Flat navy background. Headline, subtitle and the two buttons, left-aligned.
   - Keep the small "Recruitment / HR / Outsourcing" line.
   - One hero only, no rotating banners.
   - **Photo slot built but switched off.** The right-hand team photo from the wireframe is ready in code (rounded frame, restrained navy overlay, alt text). Adding a photo later means dropping the file into `assets/img/photos/` and setting its name in `data/site-content.js`. No layout work needed.
2. **Stats strip:** the five numbers in orange on white, directly under the hero, as in the wireframe. The two intro paragraphs move below the stats, as a short "About Geniebag" block.
3. **Service cards (decided: 4 + 3 grid):**
   - Short labels and an outline icon on soft-grey cards, all the same size.
   - Desktop: 4 cards on the first row, 3 on the second, with the second row centred. Tablet: 2 columns. Mobile: 1 column.
   - The same layout is used on the Services page.
4. **Navy strip** before the footer: "Trusted clients • Global presence • Request a consultation", as in the wireframe.

### B5 — Service page template (PDF section 17)
Order: **Hero with value proposition → service scope → method or delivery model → benefits and deliverables → related industries → enquiry CTA.**

- **Hero:** the H1 stays the service name, which is better for search. The PDF's banner copy options go in the hero as the value line:

  | Service | Banner line |
  |---|---|
  | Recruitment | Building Teams. Empowering Businesses. |
  | International | Global Reach. Exceptional Talent. |
  | BPO | Outsource Smarter. Grow Faster. |
  | HR Audit | Stronger Systems. Greater Confidence. |

  The other three services keep their Part A taglines.
- **New "Related industries" section (decided: I propose, you approve).** It sits between the deliverables and the enquiry CTA. It shows industry tags that link to the Industries page, using only the industry names from Part A and adding no new text. Proposed mapping, **awaiting your approval**:

  | Service | Related industries |
  |---|---|
  | Recruitment & Staffing | Healthcare & Hospitals · Pharmaceuticals & Life Sciences · Manufacturing & Engineering · Banking, Financial Services & Insurance · Information Technology & Software · Retail, FMCG & Consumer Products |
  | International Manpower & Recruitment | Healthcare & Hospitals · Manufacturing & Engineering · Construction, Infrastructure & Real Estate · Mining, Energy & Industrial Projects · Banking, Financial Services & Insurance |
  | Business Process Outsourcing (BPO) | Banking, Financial Services & Insurance · Information Technology & Software · Retail, FMCG & Consumer Products · Travel & Hospitality · Automobile & Automotive |
  | HR Outsourcing & Payroll | Manufacturing & Engineering · Healthcare & Hospitals · Retail, FMCG & Consumer Products · Information Technology & Software · Construction, Infrastructure & Real Estate |
  | HR Compliance & Audit | Manufacturing & Engineering · Healthcare & Hospitals · Pharmaceuticals & Life Sciences · Banking, Financial Services & Insurance · Retail, FMCG & Consumer Products · Information Technology & Software |
  | Organisational Advisory & Training | Manufacturing & Engineering · Healthcare & Hospitals · Banking, Financial Services & Insurance · Information Technology & Software · Retail, FMCG & Consumer Products · Automobile & Automotive |
  | HR Technology & Virtual HR | Information Technology & Software · Retail, FMCG & Consumer Products · Healthcare & Hospitals · Manufacturing & Engineering · Banking, Financial Services & Insurance |

  The mapping lives in `data/site-content.js` (one `industries` list per service), so it's easy to change.
- **HR Compliance & Audit stays prominent:**
  - it's the highlighted card on Home and the Services page
  - it keeps its own consultation button (done)
  - it gets a small "Featured" badge in the Services dropdown

### B6 — Photography and icons
- **Photos (decided: none available yet, so the design has no photos):**
  - The PDF asks for *real* team, office, manufacturing, healthcare and client-approved photos. None exist yet, and template stock photos won't be used instead.
  - Photo slots are built but **switched off** on the Home hero, About and Careers. Each turns on when a file name is set in `data/site-content.js`, and each has alt text ready.
  - The stock office photo in the Contact page hero is removed. That hero becomes flat navy like the others.
  - No handshake or generic stock images anywhere.
  - Photos to request from Geniebag later: team at work, office, one healthcare setting, one manufacturing setting, and client-approved project photos.
- **Icons:** switch every icon from Font Awesome **Solid** to Font Awesome **Regular**. Regular is the outline style, and its font is already included. One family, one weight, everywhere.
- **Clean-up:**
  - remove the heavy hero gradient and the decorative rings and blobs on the CTA band
  - make backgrounds flat navy, grey or white

### B7 — Motion and speed
| Item now | Change |
|---|---|
| Loading screen that counts to 100% before every page | **Remove (decided).** It delays every page by about 1–3 seconds. Delete its markup from every page and its script/styles from the bundle. |
| Smooth-scroll engine (GSAP ScrollSmoother) | **Turn off (decided).** Use normal browser scrolling. Remove the wrapper dependency and drop the GSAP smoothing files from `core.min.js` if nothing else needs them, which cuts the JavaScript size. Then re-test back-to-top, the sticky header and anchor links (`#contact-form`, `#openings`). |
| Scroll-in animations (fade-up) | Keep only a short, subtle fade on section headings. Fully off when the visitor has "reduce motion" switched on. |
| Logo marquee and any autoplay | None on the Part A pages; keep it that way |

**Images:** compress them and use WebP, with `width`/`height` set and lazy loading below the fold.

### B8 — Accessibility (WCAG AA)
- Re-run the contrast check after the new colours are in.
- Keep keyboard focus visible everywhere, and keep the menu and dropdown keyboard-usable (dropdown done in Part A).
- Keep labelled form fields (done), descriptive alt text, and 44–48px touch targets.
- Phone and email stay easy to reach: header button, footer, floating WhatsApp button.

### B9 — Remaining pages
- **Contact page:** move its 81 hard-coded colours in `contact.css` to tokens.
- **FAQ, Case Studies, 404 (decided: new colours and fonts only):** they pick up the new tokens, fonts and buttons, with no layout work. The loading-screen and smooth-scroll removal also applies to them, so they keep working. Their old HR-audit text isn't changed.

---

## 4. Order of work

| Step | What | Why this order |
|---|---|---|
| 1 | B0 colour tokens + B1 fonts | Changes about 80% of the look in one go |
| 2 | B2 spacing + B3 buttons, links, header, CTA band | Shared parts on every page |
| 3 | B7 remove loading screen and smooth scroll | Simplifies testing everything after |
| 4 | B4 homepage layout | Biggest visible change |
| 5 | B5 service page template (+ related industries) | Applies to 7 pages at once through the generator |
| 6 | B6 icons and photo slots | Small, many places |
| 7 | B9 contact page and leftover hard-coded colours | Clean-up |
| 8 | B8 accessibility pass + final check | Last, on the finished look |

**How each step is checked:**
- `npm run build`
- Screenshots at 390 / 768 / 1024 / 1366px of Home, a service page, Contact and Our Clients, compared before and after
- Contrast script
- No console errors and no sideways scroll
- Every link still works

---

## 5. Decisions (confirmed 4 Dec 2026)

| # | Topic | Decision |
|---|---|---|
| 1 | Photos | None available now. Text-only navy hero; photo slots built but switched off; Contact stock photo removed. |
| 2 | Button shape | Change to 8px rounded corners, per the PDF. |
| 3 | Loading screen and smooth scrolling | Remove both. |
| 4 | Seven service cards | 4 + 3 grid, all cards the same size. |
| 5 | Related industries | Proposed mapping in B5. **Your approval is still needed.** |
| 6 | FAQ / Case Studies / 404 | New colours and fonts only, no layout work. |
| 7 | Homepage hero without photo | Text-only, with the photo slot ready for later. |

**Still open:** only the related-industries mapping in B5. Approve it as is, or tell me what to change.

---

## 6. Status: done (4 Dec 2026)

| Step | Result |
|---|---|
| B0 Colours | 387 old colour values mapped to the PDF palette (`scripts/apply-palette.js`); tokens in `geniebag-theme.css`. Bright blue removed. |
| B1 Fonts | Manrope + Inter self-hosted in `assets/fonts/` (72 KB, OFL licence), preloaded; Google Fonts removed from all 18 pages. H1 52px, H2 33px, body 17px / 1.6. Sentence-case labels. |
| B2 Layout | 1240px container, 88/64/48px section padding, 12px cards, 8px buttons, light borders, hover-only shadows. |
| B3 Buttons & header | Orange + white text; navy / white outlines; 48px tall; visible focus ring (white on navy). Navy CTA band without decoration. |
| B4 Homepage | Wireframe order: hero, stats, intro, 4 + 3 service grid (HR Audit "Featured"), industries, why, global, clients, CTA. Text-only hero; photo slot ready. |
| B5 Service pages | PDF banner lines in the hero (4 services); approved Related Industries section linking to `industries#…`. |
| B6 Icons & photos | All icons Font Awesome Regular (outline). Contact hero stock photo removed. Photo slots: `heroImage` in `data/site-content.js`. |
| B7 Motion | Loading screen and ScrollSmoother removed; native scrolling. |
| B8 Accessibility | Contrast audit: 0 failures on all 10 Part A pages at 1366px. |
| B9 Other pages | Contact restyled; FAQ, Case Studies, 404 get new colours/fonts/header/footer only. |

**To add photos later:** put the file in `assets/img/photos/`, set `heroImage.file` for Home, About or Careers in `data/site-content.js`, run `npm run build`.

## 7. Re-check against the PDF (4 Dec 2026)

Measured in a real browser on all 15 Part A pages at 1366px and 390px. Issues found and fixed in this pass: outline buttons were still pill-shaped; card titles 20px (now 22px, PDF H3 22–26px); hero subtitle 20px (now 18px); mobile body 17px (now 16px); contact page H1 68px / H2 50px at weight 600 (now 52px / 34px at 700); tags and badges pill-shaped (now 8px / 6px); bold Inter 700 (now 600); 18px / 14px grid gaps (now 24px); the hidden mobile menu caught keyboard focus; handshake icons on "Partnership" / "Long-Term Partnership" replaced; contact section padding 104px (now 88px).

Known, accepted deviations: orange is ~0.7% of each page (an accent; the PDF's "roughly 5%" would need orange areas it also warns against); short pages (Careers, Contact, Global Presence, Industries) are ~40–49% navy because the hero, closing band and footer dominate; content grids use CSS grid inside the 1240px container rather than Bootstrap's 12 columns (used in the footer); no real photos yet; the header CTA button is hidden on phones (the WhatsApp button and menu panel carry it).

## 8. Colour balance, 12-column grid and phones brought in line with the PDF (4 Dec 2026)

- **12-column grid (PDF section 17):** every content container is now a 12-column grid with 24px gutters. Text spans 8 columns, hero headline 9, cards span 3 (4-up) or 4 (3-up), two-column blocks 6 + 6, logos 2, stats 2+2+2+2+4, the 7 services 4 × 3 then 3 × 4. Contact: info cards 3 × 4, form 7 + office card 5. Tablet: 2-up (span 6); phones: single column.
- **Phones (PDF: "keep the call and enquiry actions easy to reach"):** fixed bottom bar below 992px with **Call** (tel link) and **Request a Consultation** (48px buttons); WhatsApp and back-to-top sit above it; hidden on desktop.
- **Colour balance (PDF: ~70% white/grey, 25% navy, 5% orange):** closing CTA band is now the burnt-orange accent block (white text, white primary button with navy text); Home's Global Presence section is a navy band (as in the wireframe); the HR Audit methodology sits on a navy band; Contact office card is a light card; heroes, CTA band and desktop footer links made more compact; back-to-top gradient removed.
  - Measured site-wide: **67% white/grey, 26% navy, 4.4% orange** (+2% text/logos). Long pages ~70 / 22–26 / 3–5%.
  - Short pages (Services overview, Industries, Global Presence, Careers) remain navy-heavy (34–45%) because the PDF's navy hero and navy footer alone fill ~40% of a ~2,200px page; Contact has ~1% orange because it has no closing band (the form's button is the orange action).

## 9. Decisions after the final check (4 Dec 2026)

- **Photos:** no real Geniebag photos yet, so **temporary placeholder photos** are used on 4 heroes (Home, About, Careers, HR Compliance & Audit), taken from images the previous site already used. Files: `assets/img/photos/temp-*.webp` (960 × 720, 39–61 KB). Desktop only (from 992px, 7 + 5 columns with a restrained navy overlay); phones keep the short text hero and do not download the photo. Each is marked `temporary: true` with a comment in `data/site-content.js` → replace the file, or set `file: ""` to hide it.
- **Stats** (18+ years, 100+ clients, 10,000+ database, 1,000+ placements, less than 2% replacement rate): **confirmed by management.**
- **Logo:** decision later.
- **Client logos:** being updated separately (Antigravity) to the PDF's 15 suggested brands, authorised logos only.
- **Domain and FAQ / Case Studies pages:** pending (Part C).
