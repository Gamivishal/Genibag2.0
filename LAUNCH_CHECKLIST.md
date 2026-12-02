# Geniebag Solutions — Launch Checklist

Updated after full quality, consistency, image, and accessibility cleanup.

**Total items to resolve before launch:** 175 (0 lorem ipsum found)

## 1. Environment & Post-Deploy API Checks
- [ ] **Confirm Official Logo & Brand Name:** Confirm with the owner whether the official brand/logo is **"GENIEBAG SOLUTIONS (The Management Basket)"** or **"GENIEBAG HR & OUTSOURCING SOLUTIONS"**, and update `logo` / `logoLight` in `scripts/site-config.js` (add light-on-dark logo file for sticky header).
- [ ] Set `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, and optional `LEADS_WEBHOOK_URL` in Vercel Project Settings (see `DEPLOY_NOTES.md` and `.env.example`).
- [ ] Verify `/api/contact` live after Vercel deploy (valid submission, invalid submission, internal notification email, visitor acknowledgement email, and lead log).
- [ ] Run live Chrome DevTools mobile Lighthouse & 360px/390px/768px/1280px visual pass on the deployed URL.

## 1B. Launch-Mode Rewritten Claims Pending Owner Confirmation

In `MODE: "launch"` (`scripts/site-config.js`), unconfirmed `[CONFIRM WITH GENIEBAG]` and `[CONFIRM SLA]` claims were rewritten to safe, general wording. Once confirmed by Geniebag Solutions, restore the specific wording (or switch to confirmed values in `scripts/mode-content.js` / `scripts/sync-shared.js`):

| Page | Location / Item | Original Specific Wording (`review` mode) | Safe `launch` Mode Wording |
| :--- | :--- | :--- | :--- |
| `about.html` | Confidentiality & Data Handling (Item 1) | Mutual NDA executed on request before any employee or payroll documents are shared. `[CONFIRM WITH GENIEBAG]` | Your information is handled confidentially and shared only with the assigned review team. |
| `about.html` | Confidentiality & Data Handling (Item 2) | Restricted access limited strictly to the assigned review team on a need-to-know basis. `[CONFIRM WITH GENIEBAG]` | Employee and payroll records are reviewed discreetly using agreed document-sharing protocols. |
| `about.html` | Confidentiality & Data Handling (Item 3) | Secure digital storage and controlled document-transfer protocols throughout the review. `[CONFIRM WITH GENIEBAG]` | Scope and confidentiality expectations are confirmed in writing before any review begins. |
| `about.html` | Confidentiality & Data Handling (Item 4) | Client working files returned or permanently deleted at engagement closure. `[CONFIRM WITH GENIEBAG]` | Working access is limited strictly to the purpose of completing the agreed HR review. |
| `faq.html` | Q: Do you work with companies outside Ahmedabad or Gujarat? | Yes. While our head office is in Ahmedabad, Gujarat, we support clients across India and international markets through virtual document reviews, remote leadership readouts, and on-site visits where required. `[CONFIRM WITH GENIEBAG]` | Yes. While our head office is in Ahmedabad, Gujarat, we work with organisations across India and international markets based on the agreed engagement scope. |
| `faq.html` | Q: How long does each engagement take? | An HR Health Check typically takes 5 to 7 business days, while a Comprehensive HR Audit generally takes 1 to 3 weeks depending on headcount, number of locations, and sampling scope. Governance & Implementation Support runs on agreed milestones or a monthly cadence. `[CONFIRM WITH GENIEBAG]` | Engagement timelines depend on your workforce size, number of operating locations, and review scope. A clear schedule is agreed with you during the initial HR Readiness Call. |
| `faq.html` | Q: How is pricing decided? | Fees are scoped proportionately based on your employee strength, number of operating locations, industry complexity, and the package selected. You receive a clear, custom quote after the initial readiness call with no hidden retainers. `[CONFIRM WITH GENIEBAG]` | Pricing is customised based on your employee strength, operating locations, and the package selected, and is confirmed in a tailored proposal after the readiness call. |
| `faq.html` | Q: How do you keep our employee information confidential? | All reviews are governed by mutual NDA on request, with access restricted strictly to the assigned review team. We use secure document-handling protocols and representative sampling, and client working files are returned or deleted at engagement closure. `[CONFIRM WITH GENIEBAG]` | Your information is handled confidentially and shared only with the review team, with document-handling expectations confirmed before any records are shared. |
| `contact.html` | Hero SLA subtitle | Tell us a little about your business. We'll respond within one business day. `[CONFIRM SLA]` | Tell us a little about your business. We'll get back to you promptly. |

## 2. Content & Client Inputs Required

| File | Line | Marker | Context / What Is Needed |
| :--- | :--- | :--- | :--- |
| `index.html` | 134 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `index.html` | 149 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `index.html` | 150 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `index.html` | 158 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `index.html` | 1094 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: 4-6 approved client logo image files and written permission -->` |
| `index.html` | 1096 | `[PLACEHOLDER: Client Logo 1]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 1]</div>` |
| `index.html` | 1097 | `[PLACEHOLDER: Client Logo 2]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 2]</div>` |
| `index.html` | 1098 | `[PLACEHOLDER: Client Logo 3]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 3]</div>` |
| `index.html` | 1099 | `[PLACEHOLDER: Client Logo 4]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 4]</div>` |
| `index.html` | 1100 | `[PLACEHOLDER: Client Logo 5]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 5]</div>` |
| `index.html` | 1101 | `[PLACEHOLDER: Client Logo 6]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 6]</div>` |
| `index.html` | 1103 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: 3 authentic client testimonials with name, designation, and organisation -->` |
| `index.html` | 1106 | `[PLACEHOLDER: Verified client testimonial on HR Health Check or Compliance Audit impact.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified client testimonial on HR Health Check or Compliance Audit impact.]&rdquo;</blo` |
| `index.html` | 1107 | `[PLACEHOLDER: Name, Designation &mdash; Manufacturing Client]` | `<p class="gb-testi-card__author">[PLACEHOLDER: Name, Designation &mdash; Manufacturing Client]</p>` |
| `index.html` | 1110 | `[PLACEHOLDER: Verified client testimonial on process clarity and risk reduction.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified client testimonial on process clarity and risk reduction.]&rdquo;</blockquote>` |
| `index.html` | 1111 | `[PLACEHOLDER: Name, Designation &mdash; Hospitality / Engineering Client]` | `<p class="gb-testi-card__author">[PLACEHOLDER: Name, Designation &mdash; Hospitality / Engineering Client]</p>` |
| `index.html` | 1114 | `[PLACEHOLDER: Verified client testimonial on HR governance implementation support.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified client testimonial on HR governance implementation support.]&rdquo;</blockquot` |
| `index.html` | 1115 | `[PLACEHOLDER: Name, Designation &mdash; Growing SME Client]` | `<p class="gb-testi-card__author">[PLACEHOLDER: Name, Designation &mdash; Growing SME Client]</p>` |
| `index.html` | 1304 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `index.html` | 1326 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `index.html` | 1364 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `index.html` | 1365 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `index.html` | 1376 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `index.html` | 1413 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `about.html` | 116 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `about.html` | 131 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `about.html` | 132 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `about.html` | 140 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `about.html` | 252 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: real team or office photography to replace stock imagery -->` |
| `about.html` | 320 | `[PLACEHOLDER_LINKEDIN_URL]` | `<a href="[PLACEHOLDER_LINKEDIN_URL]" target="_blank" rel="noopener noreferrer" aria-label="Krishant on LinkedIn ([PLACEH` |
| `about.html` | 321 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: founder LinkedIn profile URL -->` |
| `about.html` | 331 | `[PLACEHOLDER: Prior leadership roles, key industry mandates, and career milestones.]` | `<p><strong>Professional Background &amp; Experience:</strong> 18+ years in HR and outsourcing across India and internati` |
| `about.html` | 332 | `[PLACEHOLDER: Academic degrees, labour law / HR certifications, and professional memberships.]` | `<p><strong>Qualifications &amp; Certifications:</strong> [PLACEHOLDER: Academic degrees, labour law / HR certifications,` |
| `about.html` | 345 | `[PLACEHOLDER: Short first-person note from Krishant on why he founded Geniebag Solutions to help growing businesses move from reactive HR paperwork to proactive compliance and governance.]` | `<p>&ldquo;[PLACEHOLDER: Short first-person note from Krishant on why he founded Geniebag Solutions to help growing busin` |
| `about.html` | 353 | `[PLACEHOLDER_LINKEDIN_URL]` | `<a href="[PLACEHOLDER_LINKEDIN_URL]" target="_blank" rel="noopener noreferrer" class="theme-btn gb-btn-secondary">` |
| `about.html` | 354 | `[PLACEHOLDER]` | `<span class="btn-title"><i class="fa-brands fa-linkedin-in me-1" aria-hidden="true"></i> Connect on LinkedIn [PLACEHOLDE` |
| `about.html` | 458 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Mutual NDA executed on request before any employee ` |
| `about.html` | 459 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Restricted access limited strictly to the assigned ` |
| `about.html` | 460 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Secure digital storage and controlled document-tran` |
| `about.html` | 461 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Client working files returned or permanently delete` |
| `about.html` | 481 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `about.html` | 503 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `about.html` | 541 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `about.html` | 542 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `about.html` | 553 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `about.html` | 584 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service.html` | 116 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `service.html` | 131 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `service.html` | 132 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `service.html` | 140 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service.html` | 242 | `[PLACEHOLDER]` | `Indicative from &#8377;[PLACEHOLDER] <span class="gb-u-25">Custom quote based on employee strength</span>` |
| `service.html` | 265 | `[PLACEHOLDER]` | `Indicative from &#8377;[PLACEHOLDER] <span class="gb-u-28">Custom quote based on employee strength</span>` |
| `service.html` | 288 | `[PLACEHOLDER]` | `Indicative from &#8377;[PLACEHOLDER] <span class="gb-u-25">Custom quote based on employee strength</span>` |
| `service.html` | 501 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service.html` | 523 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service.html` | 561 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `service.html` | 562 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `service.html` | 573 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `service.html` | 608 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service-details.html` | 116 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `service-details.html` | 131 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `service-details.html` | 132 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `service-details.html` | 140 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service-details.html` | 433 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service-details.html` | 455 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service-details.html` | 493 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `service-details.html` | 494 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `service-details.html` | 505 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `service-details.html` | 530 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `case-studies.html` | 101 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `case-studies.html` | 116 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `case-studies.html` | 117 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `case-studies.html` | 125 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `case-studies.html` | 213 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: Add approved client logo files to assets/img/clients/ and replace placeholders -->` |
| `case-studies.html` | 215 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 216 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 217 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 218 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 219 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 220 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 234 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: Replace all 3 [SAMPLE - REPLACE WITH REAL CLIENT DATA] cards with approved case studies -->` |
| `case-studies.html` | 240 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 245 | `[SAMPLE]` | `<h3>[SAMPLE] Multi-Shift Factory Compliance &amp; Contractor Audit</h3>` |
| `case-studies.html` | 248 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe statutory register, shift roster, or contract labour gaps.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe statutory register, shift roster, or contract labour gaps.]</dd>` |
| `case-studies.html` | 250 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe Comprehensive HR Audit scope and remediation plan.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe Comprehensive HR Audit scope and remediation plan.]</dd>` |
| `case-studies.html` | 252 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., gaps closed, audit readiness achieved.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., gaps closed, audit readiness achieved.]</dd>` |
| `case-studies.html` | 262 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 267 | `[SAMPLE]` | `<h3>[SAMPLE] Multi-Site Onboarding, Wage Records &amp; POSH Setup</h3>` |
| `case-studies.html` | 270 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe high-turnover documentation and wage-record inconsistencies.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe high-turnover documentation and wage-record inconsistencies.]</dd>` |
| `case-studies.html` | 272 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Health Check and Policy/POSH governance updates.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Health Check and Policy/POSH governance updates.]</dd>` |
| `case-studies.html` | 274 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., standardised onboarding files and IC compliance.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., standardised onboarding files and IC compliance.]</dd>` |
| `case-studies.html` | 284 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 289 | `[SAMPLE]` | `<h3>[SAMPLE] Scaling HR Governance &amp; Payroll Controls</h3>` |
| `case-studies.html` | 292 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe informal policies and PF/ESIC/TDS reconciliation gaps.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe informal policies and PF/ESIC/TDS reconciliation gaps.]</dd>` |
| `case-studies.html` | 294 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Governance &amp; Implementation Support.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Governance &amp; Implementation Support.]</dd>` |
| `case-studies.html` | 296 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., compliance calendar established, zero overdue filings.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., compliance calendar established, zero overdue filings.]</dd>` |
| `case-studies.html` | 315 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 316 | `[SAMPLE: Client Engagement Title]` | `<h3 class="gb-u-34">[SAMPLE: Client Engagement Title]</h3>` |
| `case-studies.html` | 320 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Industry (e.g. Manufacturing / Healthcare / IT / BFSI), employee strength band, and number of operating locations.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Industry (e.g. Manufacturing / Healthcare / IT / BFSI), employee strength ba` |
| `case-studies.html` | 324 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Specific compliance gaps, inspection exposure, or process bottlenecks faced before engaging Geniebag.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Specific compliance gaps, inspection exposure, or process bottlenecks faced ` |
| `case-studies.html` | 328 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Audit package selected, sampling methodology, and stakeholder interviews conducted.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Audit package selected, sampling methodology, and stakeholder interviews con` |
| `case-studies.html` | 332 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Risk-rated Findings Register, 90-day Corrective Action Plan, updated policy suite, and compliance calendar.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Risk-rated Findings Register, 90-day Corrective Action Plan, updated policy ` |
| `case-studies.html` | 336 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Verified metrics only—gaps identified, compliance score improvement, time saved, or penalties avoided.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Verified metrics only—gaps identified, compliance score improvement, time sa` |
| `case-studies.html` | 340 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Direct quote from leadership or HR head.]` | `<p>&ldquo;[SAMPLE - REPLACE WITH REAL CLIENT DATA: Direct quote from leadership or HR head.]&rdquo;</p>` |
| `case-studies.html` | 358 | `[PLACEHOLDER: Verified quote on how Geniebag helped uncover statutory gaps and build an inspection-ready HR process.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified quote on how Geniebag helped uncover statutory gaps and build an inspection-re` |
| `case-studies.html` | 362 | `[PLACEHOLDER: Client Name]` | `<p class="gb-cs-testi__name">[PLACEHOLDER: Client Name]</p>` |
| `case-studies.html` | 363 | `[PLACEHOLDER: Role, Company Name]` | `<p class="gb-cs-testi__role">[PLACEHOLDER: Role, Company Name]</p>` |
| `case-studies.html` | 370 | `[PLACEHOLDER: Verified quote on plain-language reporting, confidentiality, and practical implementation support.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified quote on plain-language reporting, confidentiality, and practical implementati` |
| `case-studies.html` | 374 | `[PLACEHOLDER: Client Name]` | `<p class="gb-cs-testi__name">[PLACEHOLDER: Client Name]</p>` |
| `case-studies.html` | 375 | `[PLACEHOLDER: Role, Company Name]` | `<p class="gb-cs-testi__role">[PLACEHOLDER: Role, Company Name]</p>` |
| `case-studies.html` | 382 | `[PLACEHOLDER: Verified quote for clients preferring confidentiality.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified quote for clients preferring confidentiality.]&rdquo;</blockquote>` |
| `case-studies.html` | 387 | `[PLACEHOLDER]` | `<p class="gb-cs-testi__role">HR Head, Manufacturing company, Gujarat [PLACEHOLDER]</p>` |
| `case-studies.html` | 408 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `case-studies.html` | 428 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `case-studies.html` | 450 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `case-studies.html` | 488 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `case-studies.html` | 489 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `case-studies.html` | 500 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `case-studies.html` | 513 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `faq.html` | 89 | `[CONFIRM WITH GENIEBAG]` | `"text": "Yes. While our head office is in Ahmedabad, Gujarat, we support clients across India and international markets ` |
| `faq.html` | 97 | `[CONFIRM WITH GENIEBAG]` | `"text": "An HR Health Check typically takes 5 to 7 business days, while a Comprehensive HR Audit generally takes 1 to 3 ` |
| `faq.html` | 129 | `[CONFIRM WITH GENIEBAG]` | `"text": "Fees are scoped proportionately based on your employee strength, number of operating locations, industry comple` |
| `faq.html` | 145 | `[CONFIRM WITH GENIEBAG]` | `"text": "All reviews are governed by mutual NDA on request, with access restricted strictly to the assigned review team.` |
| `faq.html` | 221 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `faq.html` | 236 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `faq.html` | 237 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `faq.html` | 245 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `faq.html` | 412 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">Yes. While our head office is in Ahmedabad, Gujarat, we support clients across India and internationa` |
| `faq.html` | 424 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">An HR Health Check typically takes 5 to 7 business days, while a Comprehensive HR Audit generally tak` |
| `faq.html` | 472 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">Fees are scoped proportionately based on your employee strength, number of operating locations, indus` |
| `faq.html` | 496 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">All reviews are governed by mutual NDA on request, with access restricted strictly to the assigned re` |
| `faq.html` | 527 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `faq.html` | 547 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `faq.html` | 569 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `faq.html` | 607 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `faq.html` | 608 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `faq.html` | 619 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `faq.html` | 649 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `contact.html` | 116 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `contact.html` | 131 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `contact.html` | 132 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `contact.html` | 140 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `contact.html` | 214 | `[CONFIRM SLA]` | `<p class="gbc-hero__sub">Tell us a little about your business. We&rsquo;ll respond within one business day. <span class=` |
| `contact.html` | 245 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `contact.html` | 247 | `[PLACEHOLDER_PHONE]` | `<a href="tel:[PLACEHOLDER_PHONE]">[PLACEHOLDER_PHONE]</a>` |
| `contact.html` | 258 | `[PLACEHOLDER: Business hours]` | `<p class="gb-u-64">Hours: [PLACEHOLDER: Business hours]</p>` |
| `contact.html` | 275 | `[PLACEHOLDER_BOOKING_LINK]` | `<p class="gbc-form__lead">Request a preferred date and time below, or book directly via our calendar link: <a href="[PLA` |
| `contact.html` | 556 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `contact.html` | 594 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `contact.html` | 595 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `contact.html` | 606 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `contact.html` | 637 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `404.html` | 115 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `404.html` | 130 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `404.html` | 131 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `404.html` | 139 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `404.html` | 245 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `404.html` | 267 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `404.html` | 305 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `404.html` | 306 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `404.html` | 317 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `404.html` | 342 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `api/contact.js` | 9 | `[PLACEHOLDER_EMAIL]` | `*   CONTACT_TO         optional, default "[PLACEHOLDER_EMAIL]" (set info@geniebag.com in Vercel).` |
| `api/contact.js` | 14 | `[PLACEHOLDER_EMAIL]` | `const DEFAULT_TO = "[PLACEHOLDER_EMAIL]";` |
| `scripts/sync-shared.js` | 45 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `scripts/sync-shared.js` | 60 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `scripts/sync-shared.js` | 61 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `scripts/sync-shared.js` | 69 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `scripts/sync-shared.js` | 140 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `scripts/sync-shared.js` | 164 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `scripts/sync-shared.js` | 202 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `scripts/sync-shared.js` | 203 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `scripts/sync-shared.js` | 214 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `scripts/sync-shared.js` | 223 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `.env.example` | 5 | `[PLACEHOLDER_EMAIL]` | `CONTACT_TO=[PLACEHOLDER_EMAIL]` |
