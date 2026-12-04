# Part A — Website Content Plan (page by page)

Source: `Docs/Geniebag_Website_Content_and_Design_Guide.pdf`, sections 01–14 (Part A / Website copy).
Scope: **content and page structure only.** Colours, fonts, spacing and layout styling (Part B) and SEO/publishing checks (Part C) come later. Until then, new pages reuse the existing CSS components.

---

## 1. Where we are now vs. where Part A takes us

| | Current site | After Part A |
|---|---|---|
| Positioning | HR Compliance & Audit consultancy only | Full HR & outsourcing company: recruitment, international manpower, BPO, HR/payroll, audit, advisory, HR tech |
| Brand name | Geniebag Solutions | Geniebag HR & Outsourcing Solutions |
| Pages | Home, About, Services, Service Details, FAQ, Contact, Case Studies, 404 | Home, About, Services hub + 7 service pages, Industries, Global Presence, Our Clients, Careers, Contact, 404 |
| Main CTA | Book a Free HR Readiness Call | Request a Consultation |

---

## 2. How we will build each page (same steps every time)

1. **Copy:** Put the PDF text in exactly as written, with British spelling. The only change is fixing the typo "R&D;" → "R&D".
2. **Structure:** Each page has exactly one H1 (the page headline). Section headings are H2 and sub-items are H3.
3. **Components:** Reuse what already exists (`gb-sec`, `gb-section-head`, cards, lists, CTA band). Don't do a visual redesign yet.
4. **Shared parts:** The header, footer, CTA band and offcanvas menu come from `scripts/sync-shared.js`. Every new page gets the `GB:SHARED` markers and is added to the `PAGES` list there.
5. **Routing:** Add each new page to `_redirects` and `sitemap.xml`. `cleanUrls` in `vercel.json` already handles links without `.html`.
6. **Title and meta:** Give each page its own `<title>` and meta description, written from that page's intro text.
7. **Build and check:** Run `npm run build` and then `npm run dev`. Check the page at desktop and mobile width, click every link and button, and confirm there are no console errors.
8. **Commit:** One commit per page (or per small group of pages).

**Items management still has to confirm** (stats, client logos, domain, country list) go into `scripts/site-config.js` or are clearly marked, so they're easy to change later.

---

## 3. Phase 0: Shared foundation (do this first)

**Files:** `scripts/site-config.js`, `scripts/sync-shared.js`, `_redirects`, `sitemap.xml`, `vercel.json`

- Change the brand name to **Geniebag HR & Outsourcing Solutions** everywhere it appears (header, footer, meta author, alt text).
- Contact details from section 14:
  - Address: 304, Aniket Complex, Above Metro Showroom, Opposite Jain Derasar, Girish Coldrink Cross Road, C.G. Road, Ahmedabad – 380009, Gujarat, India
  - Phone: +91 98250 22616
  - Email: hr@geniebag.com
  - Website: www.geniebaghr.com (still to be confirmed)
- **Navigation**, following the PDF order:
  `Home | About Us | Services ▾ (7 pages) | Industries | Global Presence | Our Clients | Careers | Contact Us`
  - The Services dropdown links to the 7 service pages, plus "All Services" (the hub page).
- Header CTA button: **Request a Consultation** → `contact#contact-form`
- **Footer:**
  - Column of the 7 service links
  - Company column: About, Industries, Global Presence, Our Clients, Careers, Contact
  - Address, phone and email
- **CTA band:** Change the HR-audit wording to general wording, e.g. "Let's Build Something Better Together." with a Request a Consultation button.
- **Old pages:**
  - `service-details` redirects to `hr-compliance-audit` (its content moves there).
  - `faq` and `case-studies` aren't in Part A. They come out of the nav until we decide what to do with them (see Decisions).

---

## 4. Page-by-page plan

### Page 1: Home (PDF 01): `index.html`, full content rewrite
Sections in order (Part B's homepage wireframe already gives this order):
1. **Hero:**
   - H1 "Building Teams. Empowering Businesses. Enabling Growth."
   - Subtitle: "Your trusted partner for recruitment, HR consulting & outsourcing solutions."
   - Buttons: *Explore Our Services* (→ services hub) / *Partner With Us* (→ contact)
2. **Intro:** the two paragraphs ("At Geniebag HR & Outsourcing Solutions, we believe…", "From identifying exceptional talent…").
3. **Our Experience. Your Advantage.:** 5 stats: 18+ years · 100+ clients · 10,000+ candidate database · 1,000+ placements · Less than 2% replacement rate. Uses the existing counter animation.
4. **Comprehensive Solutions. One Trusted Partner.:** the paragraph, then **7 service cards**, each linking to its page.
5. **Short teasers linking to other pages:** Industries (10 names) → industries page, Why Geniebag (8 reasons, short form) → clients page, Global Presence (regions) → global presence page, Client logos (once approved).
6. **Enquiry CTA** (the shared band).

- **Remove:** all HR-audit-only sections (scope, methodology, deliverables, tiers, FAQ). That content moves to the HR Compliance & Audit page.

### Page 2: About Us (PDF 02): `about.html`, rewrite
1. H1 "Beyond Recruitment. Beyond Conventional HR." + the 3 intro paragraphs
2. **Our Mission** (paragraph)
3. **Our Vision** (paragraph)
4. **Our Core Values:** 6 cards, each with a name and one line:
   - Integrity: ethical and transparent practices
   - Accountability: ownership of commitments
   - Excellence: high service standards
   - Confidentiality: protection of sensitive information
   - Agility: adapting to evolving needs
   - Partnership: long-term mutual trust
5. **Why Geniebag** (the 8 reasons from PDF 13). Part C says it belongs on both Home and About.
6. CTA

### Services hub: `service.html`, rewrite
This page isn't in the PDF as its own page, but the nav needs a page to link to.
- H1 such as "Our Services", using the "Comprehensive Solutions. One Trusted Partner." paragraph
- 7 cards, each with the page title, its tagline and a link

### Service pages 1–7 (PDF 03–10), 7 new files
Every page follows this structure:
**Hero (H1 + tagline) → intro → service lists → method / models (if the PDF has them) → closing line → banner line → CTA**
Lists separated by "•" in the PDF become proper bullet lists or small cards.

| # | File | H1 / tagline | Sections from the PDF | Banner line |
|---|---|---|---|---|
| 1 | `recruitment-staffing.html` | Recruitment & Staffing Solutions / The Right Talent. The Right Fit. The Right Time. | Intro · Our Recruitment Services (10) · Our Recruitment Methodology (7 numbered steps) · closing line | Build your next winning team with Geniebag. |
| 2 | `international-recruitment.html` | International Manpower & Recruitment Solutions / Connecting Global Businesses with Exceptional Talent. | Intro · Our International Recruitment Services (9) · End-to-End Recruitment Coordination · closing line | Global Reach. Local Expertise. Reliable Talent. |
| 3 | `business-process-outsourcing.html` | Business Process Outsourcing (BPO) / You Focus on Growth. We Manage the Operations. | Intro · Sales & Lead Generation · Customer Relationship Management · Business Support Services (3 cards) · Our Engagement Models (5) · Why Outsource with Geniebag? | Reduce Operational Complexity. Scale with Confidence. |
| 4 | `hr-outsourcing-payroll.html` | HR Outsourcing & Payroll Management / Simplifying HR. Strengthening Your Business. | Intro · Our HR Outsourcing Services (10) · Payroll Management Services (8) · who it suits | Efficient HR Operations. Greater Business Focus. |
| 5 | `hr-compliance-audit.html` | HR Compliance & Audit Consultancy / Clarity for Your People. Confidence for Your Business. | Intro (2 paragraphs) · 7 audit areas (cards: title + description) · **From Discovery to Corrective Action** (PDF 08): Audit Methodology (6 steps) · What Your Organisation Receives (8) · Flexible Engagement Options (3 tiers) · disclaimer (small text) | Identify Risks. Strengthen Systems. Build a Better Organisation. |
| 6 | `organisational-advisory-training.html` | Organisational Advisory & Corporate Training / Building Organisations That Perform Better. | Intro · Organisational Advisory Services (13) · Corporate Training & Development (8) · closing line | Stronger People. Stronger Processes. Stronger Organisations. |
| 7 | `hr-technology-virtual-hr.html` | HR Technology & Virtual HR / Modern HR Solutions for Modern Businesses. | Intro · Our HR Technology & Virtual HR Solutions (10) · Who Can Benefit? (5) · closing line | Professional HR Expertise. Flexible Delivery. Smarter Operations. |

- **Page 5 (HR Compliance & Audit):** This is the page that most of the current site's content belongs on. It needs a **separate consultation CTA**, as Part B asks.
- **Tip:** Build page 5 first, from the existing `service-details.html` content. It then becomes the template for the other six.

### Industries (PDF 11): `industries.html`, new
- H1 "Industry Expertise. Customised Solutions." + intro
- 10 cards (industry name as the H3, one line on roles):
  - Healthcare & Hospitals
  - Pharmaceuticals & Life Sciences (fix "R&D;")
  - Manufacturing & Engineering
  - BFSI (Banking, Financial Services & Insurance)
  - IT & Software
  - Construction, Infrastructure & Real Estate
  - Retail, FMCG & Consumer Products
  - Automobile & Automotive
  - Travel & Hospitality
  - Mining, Energy & Industrial Projects

### Global Presence (PDF 12): `global-presence.html`, new
- H1 "Our Reach Is Global. Our Commitment Is Personal." + intro
- 5 region blocks, each listing its countries:
  - India
  - Africa
  - Middle East
  - South Asia & Southeast Asia
  - Other International Markets
- Closing line, then the banner "Connecting Talent Across Borders. Creating Opportunities."
- Keep the country list in a single data array so it's easy to edit once management confirms it.

### Our Clients (PDF 13): `clients.html`, new
- H1 "More Than a Service Provider. Your Business Partner."
- **8 Why-Us cards** (title — description)
- **Our Clients:** the paragraph, then a logo grid.
  - Until the logos are approved: show the sector names (hospitals, pharma, BFSI…), not logos. If you'd rather, we can hide the grid.
  - The 15 suggested brands only go live once permission is confirmed.

### Careers (PDF 14, part 1): `careers.html`, new
- H1 "Your Next Career Opportunity Starts Here." + intro
- **Explore Opportunities:** 7 category tags
- "Submit your profile to become part of our professional talent network."
- Buttons:
  - *Explore Current Openings*: for now, a "no openings listed, send your CV" message
  - *Submit Your Resume*: see Decisions

### Contact (PDF 14, part 2): `contact.html`, rewrite
- H1 "Let's Build Something Better Together." + intro paragraph
- Office block: company name, full address, phone (`tel:` link), email (`mailto:` link), website
- **Business Enquiry Form** with these 8 fields:
  - Name
  - Company
  - Designation
  - Contact number
  - Business email
  - Country / location
  - Service required (dropdown: the 7 services + Other)
  - Brief requirement
- Submit button: **Request a Consultation**
- **Remove these old fields:** industry, employee strength, preferred date/time, package
- **Update `api/contact.js`** to accept and validate the new fields and include them in the email. Keep the honeypot field.
- Add a short privacy and consent line under the form (from Part C).

---

## 5. Order of work

| Step | What | Why this order |
|---|---|---|
| 0 | Shared foundation (config, nav, footer, CTA, routing) | Every page depends on it |
| 1 | HR Compliance & Audit page | The existing content moves here, and it becomes the service template |
| 2 | Other 6 service pages + Services hub | Same template |
| 3 | Home | Links to all the service pages |
| 4 | About | |
| 5 | Industries, Global Presence, Our Clients | Simple content pages |
| 6 | Careers + Contact (form + API) | Needs the backend change |
| 7 | Clean-up | Retire `service-details`, update the sitemap, check every link, final build |

---

## 6. Decisions needed before / during the build

1. **FAQ and Case Studies pages:** They aren't in Part A. Options: (a) take them out of the nav but keep them online, (b) delete them with redirects, (c) rewrite later.
2. **Submit Your Resume:** (a) a simple form with CV upload to hr@geniebag.com (needs a consent line and API work), or (b) a `mailto:` link for now.
3. **Client logos:** Show the sector names until the logos are approved, or hide the section?
4. **Stats** (18+, 100+, 10,000+, 1,000+, <2%): Show them as written now and verify later, or wait for management to confirm?
5. **Domain / email:** geniebaghr.com or geniebag.com. The existing config also has info@geniebag.com, which isn't in the PDF.
6. **Service page URLs:** OK with the file names in the table above?
