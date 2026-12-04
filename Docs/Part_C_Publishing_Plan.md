# Part C — Developer & Publishing Plan

Source: `Docs/Geniebag_Website_Content_and_Design_Guide.pdf`, section 18 (page 19, Part C / Developer and publishing checklist).
Scope: getting the finished site ready to publish. Part A (wording) and Part B (design) are done and stay as they are.

---

## 1. Decisions (4 Dec 2026)

| # | Topic | Decision |
|---|---|---|
| 1 | Domain | **Not decided yet.** Keep the temporary address `genibag2-0.vercel.app`; everything is prepared so the switch is one setting (`siteUrl` in `scripts/site-config.js`) later. |
| 2 | FAQ and Case Studies pages | **Remove**, with permanent redirects: `/faq` → `/hr-compliance-audit`, `/case-studies` → `/clients`. |
| 3 | Privacy notice | **I write the draft**; Geniebag or their lawyer approves it before launch. |
| 4 | Analytics | **None for now.** No tracking cookies, so no cookie banner. |
| 5 | Enquiry inbox | **hr@geniebag.com** |
| 6 | Access (DNS, Vercel, Resend) | **Pending.** I prepare step-by-step setup instructions; the live email test waits for access. |
| 7 | Unused files | **Yes:** I list them, you approve the list, then I delete them. |
| 8 | Management permissions | **At publishing time.** I prepare a sign-off sheet to complete before launch. |

---

## 2. What the PDF asks for vs. where the site is now

| PDF item (page 19) | Status now | Plan step |
|---|---|---|
| Navigation: Home, About Us, Services (7), Industries, Global Presence, Our Clients, Careers, Contact Us | ✅ Done (Part A) | C1 check |
| Why Geniebag on the homepage and the About page | ✅ Done | C1 check |
| Descriptive page URLs, one H1 per page | ✅ Done | — |
| Unique title tags and meta descriptions | ⚠️ Unique, but 14 descriptions are 157–181 characters (search engines show about 155–160) | C2 |
| Sitemap | ⚠️ Exists; FAQ must come out; domain later | C3 |
| Mobile-friendly layouts | ✅ Done (tested at 13 screen sizes) | — |
| Fast-loading images | ❌ CSS 648 KB, JavaScript 469 KB; unused large files in the project | C5 |
| Organisation / service structured data | ❌ Only an old FAQ schema, which goes away with the FAQ page | C4 |
| Enquiry form goes to the business inbox, with confirmed submission | ⚠️ Built and validated, but sends from Resend's test sender | C6 |
| Suggested homepage title and meta description | ✅ Exactly as in the PDF | — |
| Privacy notice and consent for CVs and enquiry forms | ⚠️ Consent exists (form tick box, Careers line); **no privacy notice page** | C7 |
| Management confirmations | ⏳ At publishing time (decision 8) | Sign-off sheet (section 5) |
| (Extra) Sharing image for WhatsApp / LinkedIn previews | ❌ Still the old "Geniebag Solutions, HR Compliance" image | C2 |

---

## 3. Work, step by step

### C1 — Navigation check (no changes expected)
- Confirm the menu order on every page, at desktop and in the mobile menu.
- Confirm Why Geniebag appears on Home and About.

### C2 — Page titles, descriptions and sharing image
- **Meta descriptions:** trim the 14 long ones to 150–160 characters, keeping the PDF wording. Home stays exactly as the PDF suggests.
- **Titles:** keep them as they are. All are under 60 characters except Home, which is the PDF's own title.
- **New sharing image** (1200 × 630 px): navy and burnt orange in the Part B design, Manrope font, "Geniebag HR & Outsourcing Solutions" and the PDF tagline "People. Processes. Performance." It replaces `assets/img/og-image.jpg`.
- **Small additions:** a `theme-color` tag (navy) and `og:locale` set to `en_IN`.

### C3 — Remove the FAQ and Case Studies pages (decision 2) + sitemap
- Delete `faq.html` and `case-studies.html`, along with their stylesheets (`faq-v2.css`, `case-studies-v2.css`) and the build-script code only they used.
- Add permanent (301) redirects in all three places the site uses (`vercel.json`, `_redirects`, `.htaccess`):
  - `/faq` → `/hr-compliance-audit`
  - `/case-studies` → `/clients`
- Remove FAQ from `sitemap.xml`. The sitemap keeps the 14 live pages plus the new privacy page, with last-modified dates.
- `robots.txt` stays as it is. Its domain changes when decision 1 is made.

### C4 — Structured data (JSON-LD)
Generated from `data/site-content.js` and `scripts/site-config.js`, so it always matches the visible page:

| Page | Data |
|---|---|
| All pages | `Organization` / `ProfessionalService`: name, logo, URL, Ahmedabad address, phone, email, areas served |
| Home | `WebSite` |
| 7 service pages | `Service`: name, description, provider Geniebag, area served |
| Inner pages | `BreadcrumbList` (matches the visible breadcrumb) |

Check: the JSON must be valid on every page. Google's Rich Results Test is run after launch.

### C5 — Speed
Targets: **CSS under 150 KB, JavaScript under 200 KB, no image over 200 KB on any page.**
1. **CSS (648 KB):** most of it is unused rules from the original purchased template. Tighten the unused-CSS removal step and stop bundling rules for deleted pages.
2. **JavaScript (469 KB):** remove libraries no longer used, such as Swiper (no sliders left) and unused GSAP animation code.
3. **Images:**
   - Every image shown is already WebP and correctly sized; compress the logo files.
   - **Unused files (decision 7):** I produce a list of unused images and old documents with their sizes. **I delete only after you approve the list.**
4. **Safety check:** after every change, run all the checks (section 4) to prove nothing looks different.

### C6 — Enquiry form to hr@geniebag.com (decisions 5 and 6)
- **Now:** set `hr@geniebag.com` as the only recipient in the code and in `.env.example`.
- **Now:** write `Docs/Go_Live_Email_Setup.md` with step-by-step instructions for whoever gets access:
  1. Create or open a Resend account.
  2. Verify the sending domain by adding the DNS records Resend shows.
  3. In Vercel, add these environment variables:
     - `RESEND_API_KEY`
     - `CONTACT_TO=hr@geniebag.com`
     - `CONTACT_FROM=Geniebag Website <website@yourdomain>`
  4. Redeploy.
- **When access is available:** a live test on the real site.
  - Submit the form, and check the email arrives at hr@geniebag.com with all 8 fields.
  - Check the visitor gets the confirmation email and sees "Enquiry Received!" on the page.
  - Check a form with a missing field is blocked and sends nothing.

### C7 — Privacy notice (decision 3)
- **New page `privacy-notice.html`**, generated from `data/site-content.js` in the site design. Plain-English draft covering:
  1. Who we are (Geniebag HR & Outsourcing Solutions, Ahmedabad, hr@geniebag.com)
  2. What we collect: the 8 enquiry-form fields, and CVs sent by email
  3. Why: replying to enquiries, matching candidates with opportunities
  4. Who else handles it: the email provider (Resend) and website host (Vercel). No selling of data.
  5. How long it's kept: **two blanks for Geniebag to fill in** (enquiries, CVs)
  6. People's rights: see, correct or delete their data by writing to hr@geniebag.com
  7. Cookies: none used for tracking
  8. "Last updated" date
- **Clearly marked as a draft** in the code, and listed in the sign-off sheet. I'm not a lawyer; Geniebag or their lawyer must approve it. The law to check is India's Digital Personal Data Protection Act 2023.
- **Links added:**
  - "Privacy Notice" in the footer of every page
  - the contact form's consent tick box ("…as described in our Privacy Notice")
  - the Careers resume consent line
- Added to the sitemap.

### C8 — Domain and launch (when decision 1 is made)
1. Set `siteUrl` in `scripts/site-config.js` and run `npm run build`. Canonical links, sharing tags, the sitemap, `robots.txt` and structured data all update together.
2. Point the domain's DNS to Vercel and check HTTPS. Choose www or non-www, and redirect the other version to it.
3. If an old site lives on that domain, add permanent redirects from its old pages to the new ones.

### C9 — After launch
- Submit the sitemap in Google Search Console.
- Run Rich Results Test and PageSpeed Insights on the live site.
- Send a live form test from a phone.
- Check the WhatsApp / LinkedIn sharing preview shows the new image.

---

## 4. Order of work and checks

| Step | What | Can start |
|---|---|---|
| 1 | C1 check + C3 remove FAQ / Case Studies with redirects | Now |
| 2 | C7 privacy notice draft + links | Now |
| 3 | C2 descriptions, sharing image, small tags | Now |
| 4 | C4 structured data | Now |
| 5 | C5 speed + list of unused files (deletion after your approval) | Now |
| 6 | C6 recipient set + setup instructions | Now |
| 7 | C6 live email test | When access is available (decision 6) |
| 8 | C8 domain switch | When the domain is decided (decision 1) |
| 9 | Sign-off sheet completed, launch, C9 | At publishing (decision 8) |

**Checks after every step:**
- `npm run build`
- Part A text check (wording unchanged)
- Part B checks (sizes, fonts, contrast)
- Responsive check at phone, tablet and desktop sizes
- All links work (including the new redirects)
- No browser errors
- Valid structured data
- CSS / JavaScript / page-weight numbers before and after

---

## 5. Sign-off sheet (complete before publishing — decision 8)

| # | Item (PDF page 19 unless noted) | Status |
|---|---|---|
| M1 | Stats: 18+ years, 100+ clients, 10,000+ database, 1,000+ placements, less than 2% replacement rate | ✅ Confirmed 4 Dec 2026 |
| M2 | Expanded BPO, organisational advisory, RPO and virtual HR offerings, and that Geniebag can deliver them | ⏳ At publishing |
| M3 | International coverage; service reach vs. physical offices; authorisation for overseas manpower recruitment (e.g. an MEA Recruiting Agent licence, if it applies) | ⏳ At publishing |
| M4 | Website domain (decision 1), official email, telephone, WhatsApp number | ⏳ Domain pending |
| M5 | Permission for client logos (being updated in Antigravity to the PDF's 15 suggested, authorised logos) | ⏳ In progress |
| M6 | The 4 **temporary hero photos**: confirm usage rights or replace with real Geniebag photos | ⏳ At publishing |
| M7 | Privacy notice wording approved, and the two retention periods filled in (C7) | ⏳ After draft |
| M8 | New logo reading "Geniebag HR & Outsourcing Solutions" (current file says "Geniebag Solutions") | ⏳ Decide later |

`CLIENT_INPUTS_REQUIRED.md` in the project root describes the old audit-only site. It's replaced by this sheet and is on the list of files to delete (decision 7).

---

## 6. Progress (4 Dec 2026)

| Step | Status | Result |
|---|---|---|
| C1 Navigation check | ✅ Done | All 16 pages match the PDF menu order; Services dropdown has 8 links; Why Geniebag on Home and About. |
| C3 Remove FAQ / Case Studies | ✅ Done | Pages and their stylesheets removed; 301 redirects `/faq` → `/hr-compliance-audit`, `/case-studies` → `/clients` (plus `/service-details`) in `vercel.json`, `_redirects` and `.htaccess`; local dev server follows them too. Old review/launch mode code removed. Sitemap: 16 pages with `lastmod`. |
| C7 Privacy notice | ✅ Draft done | `privacy-notice.html` (10 sections) with a visible "Draft for approval" note and two retention periods to fill in; linked from every footer, the contact form consent and Careers. Verified the site sets no cookies, no browser storage and makes no third-party requests. |
| C2 Descriptions, sharing image, tags | ✅ Done | 12 descriptions trimmed to ≤ 160 characters (Home keeps the PDF wording, 164). New 1200 × 630 sharing image (59 KB). `og:image:width/height/alt`, `og:locale` `en_IN`, `theme-color` on every page. |
| C4 Structured data | ✅ Done | Valid JSON-LD on all 16 indexed pages: Organization + ProfessionalService, WebSite, WebPage, BreadcrumbList (matches the visible breadcrumb), Service on the 7 service pages. |
| C5 Speed | ✅ Done (file deletion awaits approval) | CSS 650 → **134 KB**; JavaScript 469 → **121 KB**; icon fonts 451 → **7 KB** (auto-subset each build); favicon 156 → 2 KB; homepage counter scripts removed. Pages now **380–475 KB** (were ~1.1 MB); Our Clients 732 KB until the logos drop to 15. 58 before/after screenshots pixel-identical. Unused files: `Docs/Unused_Files_For_Approval.md` (37 MB, nothing deleted). |
| C6 Email | ✅ Prepared | Recipient hr@geniebag.com; `.env.example` sender `website@geniebag.com`; step-by-step guide `Docs/Go_Live_Email_Setup.md`. **Live test waits for account access.** |
| C8 Domain | ⏳ Waiting | Change `siteUrl` in `scripts/site-config.js` once decided, then `npm run build`. |
| Sign-off sheet (section 5) | ⏳ At publishing | M7 now: approve the privacy notice wording and fill in the two retention periods; note the commitment "we will contact you before sharing your profile with an employer". |
