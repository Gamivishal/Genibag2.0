# Geniebag Solutions — Launch Checklist

Updated after full quality, consistency, image, and accessibility cleanup.

**Total items to resolve before launch:** 175 (0 lorem ipsum found)

## 1. Environment & Post-Deploy API Checks
- [ ] Set `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, and optional `LEADS_WEBHOOK_URL` in Vercel Project Settings (see `DEPLOY_NOTES.md` and `.env.example`).
- [ ] Verify `/api/contact` live after Vercel deploy (valid submission, invalid submission, internal notification email, visitor acknowledgement email, and lead log).
- [ ] Run live Chrome DevTools mobile Lighthouse & 360px/390px/768px/1280px visual pass on the deployed URL.

## 2. Content & Client Inputs Required

| File | Line | Marker | Context / What Is Needed |
| :--- | :--- | :--- | :--- |
| `index.html` | 141 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `index.html` | 156 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `index.html` | 157 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `index.html` | 165 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `index.html` | 1101 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: 4-6 approved client logo image files and written permission -->` |
| `index.html` | 1103 | `[PLACEHOLDER: Client Logo 1]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 1]</div>` |
| `index.html` | 1104 | `[PLACEHOLDER: Client Logo 2]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 2]</div>` |
| `index.html` | 1105 | `[PLACEHOLDER: Client Logo 3]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 3]</div>` |
| `index.html` | 1106 | `[PLACEHOLDER: Client Logo 4]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 4]</div>` |
| `index.html` | 1107 | `[PLACEHOLDER: Client Logo 5]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 5]</div>` |
| `index.html` | 1108 | `[PLACEHOLDER: Client Logo 6]` | `<div class="gb-logo-slot">[PLACEHOLDER: Client Logo 6]</div>` |
| `index.html` | 1110 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: 3 authentic client testimonials with name, designation, and organisation -->` |
| `index.html` | 1113 | `[PLACEHOLDER: Verified client testimonial on HR Health Check or Compliance Audit impact.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified client testimonial on HR Health Check or Compliance Audit impact.]&rdquo;</blo` |
| `index.html` | 1114 | `[PLACEHOLDER: Name, Designation &mdash; Manufacturing Client]` | `<p class="gb-testi-card__author">[PLACEHOLDER: Name, Designation &mdash; Manufacturing Client]</p>` |
| `index.html` | 1117 | `[PLACEHOLDER: Verified client testimonial on process clarity and risk reduction.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified client testimonial on process clarity and risk reduction.]&rdquo;</blockquote>` |
| `index.html` | 1118 | `[PLACEHOLDER: Name, Designation &mdash; Hospitality / Engineering Client]` | `<p class="gb-testi-card__author">[PLACEHOLDER: Name, Designation &mdash; Hospitality / Engineering Client]</p>` |
| `index.html` | 1121 | `[PLACEHOLDER: Verified client testimonial on HR governance implementation support.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified client testimonial on HR governance implementation support.]&rdquo;</blockquot` |
| `index.html` | 1122 | `[PLACEHOLDER: Name, Designation &mdash; Growing SME Client]` | `<p class="gb-testi-card__author">[PLACEHOLDER: Name, Designation &mdash; Growing SME Client]</p>` |
| `index.html` | 1311 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `index.html` | 1333 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `index.html` | 1371 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `index.html` | 1372 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `index.html` | 1383 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `index.html` | 1428 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `about.html` | 123 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `about.html` | 138 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `about.html` | 139 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `about.html` | 147 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `about.html` | 259 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: real team or office photography to replace stock imagery -->` |
| `about.html` | 327 | `[PLACEHOLDER_LINKEDIN_URL]` | `<a href="[PLACEHOLDER_LINKEDIN_URL]" target="_blank" rel="noopener noreferrer" aria-label="Krishant on LinkedIn ([PLACEH` |
| `about.html` | 328 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: founder LinkedIn profile URL -->` |
| `about.html` | 338 | `[PLACEHOLDER: Prior leadership roles, key industry mandates, and career milestones.]` | `<p><strong>Professional Background &amp; Experience:</strong> 18+ years in HR and outsourcing across India and internati` |
| `about.html` | 339 | `[PLACEHOLDER: Academic degrees, labour law / HR certifications, and professional memberships.]` | `<p><strong>Qualifications &amp; Certifications:</strong> [PLACEHOLDER: Academic degrees, labour law / HR certifications,` |
| `about.html` | 352 | `[PLACEHOLDER: Short first-person note from Krishant on why he founded Geniebag Solutions to help growing businesses move from reactive HR paperwork to proactive compliance and governance.]` | `<p>&ldquo;[PLACEHOLDER: Short first-person note from Krishant on why he founded Geniebag Solutions to help growing busin` |
| `about.html` | 360 | `[PLACEHOLDER_LINKEDIN_URL]` | `<a href="[PLACEHOLDER_LINKEDIN_URL]" target="_blank" rel="noopener noreferrer" class="theme-btn gb-btn-secondary">` |
| `about.html` | 361 | `[PLACEHOLDER]` | `<span class="btn-title"><i class="fa-brands fa-linkedin-in me-1" aria-hidden="true"></i> Connect on LinkedIn [PLACEHOLDE` |
| `about.html` | 465 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Mutual NDA executed on request before any employee ` |
| `about.html` | 466 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Restricted access limited strictly to the assigned ` |
| `about.html` | 467 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Secure digital storage and controlled document-tran` |
| `about.html` | 468 | `[CONFIRM WITH GENIEBAG]` | `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Client working files returned or permanently delete` |
| `about.html` | 488 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `about.html` | 510 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `about.html` | 548 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `about.html` | 549 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `about.html` | 560 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `about.html` | 599 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service.html` | 123 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `service.html` | 138 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `service.html` | 139 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `service.html` | 147 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service.html` | 249 | `[PLACEHOLDER]` | `Indicative from &#8377;[PLACEHOLDER] <span class="gb-u-25">Custom quote based on employee strength</span>` |
| `service.html` | 272 | `[PLACEHOLDER]` | `Indicative from &#8377;[PLACEHOLDER] <span class="gb-u-28">Custom quote based on employee strength</span>` |
| `service.html` | 295 | `[PLACEHOLDER]` | `Indicative from &#8377;[PLACEHOLDER] <span class="gb-u-25">Custom quote based on employee strength</span>` |
| `service.html` | 508 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service.html` | 530 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service.html` | 568 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `service.html` | 569 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `service.html` | 580 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `service.html` | 826 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service-details.html` | 123 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `service-details.html` | 138 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `service-details.html` | 139 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `service-details.html` | 147 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service-details.html` | 440 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `service-details.html` | 462 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `service-details.html` | 500 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `service-details.html` | 501 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `service-details.html` | 512 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `service-details.html` | 545 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `case-studies.html` | 108 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `case-studies.html` | 123 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `case-studies.html` | 124 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `case-studies.html` | 132 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `case-studies.html` | 220 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: Add approved client logo files to assets/img/clients/ and replace placeholders -->` |
| `case-studies.html` | 222 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 223 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 224 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 225 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 226 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 227 | `[PLACEHOLDER: Add approved logos here]` | `<div class="gb-logo-wall__item">[PLACEHOLDER: Add approved logos here]</div>` |
| `case-studies.html` | 241 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: Replace all 3 [SAMPLE - REPLACE WITH REAL CLIENT DATA] cards with approved case studies -->` |
| `case-studies.html` | 247 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 252 | `[SAMPLE]` | `<h3>[SAMPLE] Multi-Shift Factory Compliance &amp; Contractor Audit</h3>` |
| `case-studies.html` | 255 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe statutory register, shift roster, or contract labour gaps.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe statutory register, shift roster, or contract labour gaps.]</dd>` |
| `case-studies.html` | 257 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe Comprehensive HR Audit scope and remediation plan.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe Comprehensive HR Audit scope and remediation plan.]</dd>` |
| `case-studies.html` | 259 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., gaps closed, audit readiness achieved.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., gaps closed, audit readiness achieved.]</dd>` |
| `case-studies.html` | 269 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 274 | `[SAMPLE]` | `<h3>[SAMPLE] Multi-Site Onboarding, Wage Records &amp; POSH Setup</h3>` |
| `case-studies.html` | 277 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe high-turnover documentation and wage-record inconsistencies.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe high-turnover documentation and wage-record inconsistencies.]</dd>` |
| `case-studies.html` | 279 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Health Check and Policy/POSH governance updates.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Health Check and Policy/POSH governance updates.]</dd>` |
| `case-studies.html` | 281 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., standardised onboarding files and IC compliance.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., standardised onboarding files and IC compliance.]</dd>` |
| `case-studies.html` | 291 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 296 | `[SAMPLE]` | `<h3>[SAMPLE] Scaling HR Governance &amp; Payroll Controls</h3>` |
| `case-studies.html` | 299 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe informal policies and PF/ESIC/TDS reconciliation gaps.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe informal policies and PF/ESIC/TDS reconciliation gaps.]</dd>` |
| `case-studies.html` | 301 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Governance &amp; Implementation Support.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Describe HR Governance &amp; Implementation Support.]</dd>` |
| `case-studies.html` | 303 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., compliance calendar established, zero overdue filings.]` | `<dd>[SAMPLE - REPLACE WITH REAL CLIENT DATA: e.g., compliance calendar established, zero overdue filings.]</dd>` |
| `case-studies.html` | 322 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` | `<span class="gb-cs-sample-note">[SAMPLE - REPLACE WITH REAL CLIENT DATA]</span>` |
| `case-studies.html` | 323 | `[SAMPLE: Client Engagement Title]` | `<h3 class="gb-u-34">[SAMPLE: Client Engagement Title]</h3>` |
| `case-studies.html` | 327 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Industry (e.g. Manufacturing / Healthcare / IT / BFSI), employee strength band, and number of operating locations.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Industry (e.g. Manufacturing / Healthcare / IT / BFSI), employee strength ba` |
| `case-studies.html` | 331 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Specific compliance gaps, inspection exposure, or process bottlenecks faced before engaging Geniebag.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Specific compliance gaps, inspection exposure, or process bottlenecks faced ` |
| `case-studies.html` | 335 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Audit package selected, sampling methodology, and stakeholder interviews conducted.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Audit package selected, sampling methodology, and stakeholder interviews con` |
| `case-studies.html` | 339 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Risk-rated Findings Register, 90-day Corrective Action Plan, updated policy suite, and compliance calendar.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Risk-rated Findings Register, 90-day Corrective Action Plan, updated policy ` |
| `case-studies.html` | 343 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Verified metrics only—gaps identified, compliance score improvement, time saved, or penalties avoided.]` | `<p>[SAMPLE - REPLACE WITH REAL CLIENT DATA: Verified metrics only—gaps identified, compliance score improvement, time sa` |
| `case-studies.html` | 347 | `[SAMPLE - REPLACE WITH REAL CLIENT DATA: Direct quote from leadership or HR head.]` | `<p>&ldquo;[SAMPLE - REPLACE WITH REAL CLIENT DATA: Direct quote from leadership or HR head.]&rdquo;</p>` |
| `case-studies.html` | 365 | `[PLACEHOLDER: Verified quote on how Geniebag helped uncover statutory gaps and build an inspection-ready HR process.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified quote on how Geniebag helped uncover statutory gaps and build an inspection-re` |
| `case-studies.html` | 369 | `[PLACEHOLDER: Client Name]` | `<p class="gb-cs-testi__name">[PLACEHOLDER: Client Name]</p>` |
| `case-studies.html` | 370 | `[PLACEHOLDER: Role, Company Name]` | `<p class="gb-cs-testi__role">[PLACEHOLDER: Role, Company Name]</p>` |
| `case-studies.html` | 377 | `[PLACEHOLDER: Verified quote on plain-language reporting, confidentiality, and practical implementation support.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified quote on plain-language reporting, confidentiality, and practical implementati` |
| `case-studies.html` | 381 | `[PLACEHOLDER: Client Name]` | `<p class="gb-cs-testi__name">[PLACEHOLDER: Client Name]</p>` |
| `case-studies.html` | 382 | `[PLACEHOLDER: Role, Company Name]` | `<p class="gb-cs-testi__role">[PLACEHOLDER: Role, Company Name]</p>` |
| `case-studies.html` | 389 | `[PLACEHOLDER: Verified quote for clients preferring confidentiality.]` | `<blockquote>&ldquo;[PLACEHOLDER: Verified quote for clients preferring confidentiality.]&rdquo;</blockquote>` |
| `case-studies.html` | 394 | `[PLACEHOLDER]` | `<p class="gb-cs-testi__role">HR Head, Manufacturing company, Gujarat [PLACEHOLDER]</p>` |
| `case-studies.html` | 415 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `case-studies.html` | 435 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `case-studies.html` | 457 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `case-studies.html` | 495 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `case-studies.html` | 496 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `case-studies.html` | 507 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `case-studies.html` | 528 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `faq.html` | 96 | `[CONFIRM WITH GENIEBAG]` | `"text": "Yes. While our head office is in Ahmedabad, Gujarat, we support clients across India and international markets ` |
| `faq.html` | 104 | `[CONFIRM WITH GENIEBAG]` | `"text": "An HR Health Check typically takes 5 to 7 business days, while a Comprehensive HR Audit generally takes 1 to 3 ` |
| `faq.html` | 136 | `[CONFIRM WITH GENIEBAG]` | `"text": "Fees are scoped proportionately based on your employee strength, number of operating locations, industry comple` |
| `faq.html` | 152 | `[CONFIRM WITH GENIEBAG]` | `"text": "All reviews are governed by mutual NDA on request, with access restricted strictly to the assigned review team.` |
| `faq.html` | 228 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `faq.html` | 243 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `faq.html` | 244 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `faq.html` | 252 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `faq.html` | 419 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">Yes. While our head office is in Ahmedabad, Gujarat, we support clients across India and internationa` |
| `faq.html` | 431 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">An HR Health Check typically takes 5 to 7 business days, while a Comprehensive HR Audit generally tak` |
| `faq.html` | 479 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">Fees are scoped proportionately based on your employee strength, number of operating locations, indus` |
| `faq.html` | 503 | `[CONFIRM WITH GENIEBAG]` | `<p class="gb-u-59">All reviews are governed by mutual NDA on request, with access restricted strictly to the assigned re` |
| `faq.html` | 534 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `faq.html` | 554 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `faq.html` | 576 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `faq.html` | 614 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `faq.html` | 615 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `faq.html` | 626 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `faq.html` | 664 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `contact.html` | 123 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `contact.html` | 138 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `contact.html` | 139 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `contact.html` | 147 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `contact.html` | 221 | `[CONFIRM SLA]` | `<p class="gbc-hero__sub">Tell us a little about your business. We&rsquo;ll respond within one business day. <span class=` |
| `contact.html` | 252 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `contact.html` | 254 | `[PLACEHOLDER_PHONE]` | `<a href="tel:[PLACEHOLDER_PHONE]">[PLACEHOLDER_PHONE]</a>` |
| `contact.html` | 265 | `[PLACEHOLDER: Business hours]` | `<p class="gb-u-64">Hours: [PLACEHOLDER: Business hours]</p>` |
| `contact.html` | 282 | `[PLACEHOLDER_BOOKING_LINK]` | `<p class="gbc-form__lead">Request a preferred date and time below, or book directly via our calendar link: <a href="[PLA` |
| `contact.html` | 563 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `contact.html` | 601 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `contact.html` | 602 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `contact.html` | 613 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `contact.html` | 652 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `404.html` | 122 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:) for offcanvas quick link -->` |
| `404.html` | 137 | `[PLACEHOLDER_PHONE]` | `<p>[PLACEHOLDER_PHONE]</p>` |
| `404.html` | 138 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone, business hours, legal entity name and registration number -->` |
| `404.html` | 146 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `404.html` | 252 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
| `404.html` | 274 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: company social profile URLs (LinkedIn, Twitter, Facebook) -->` |
| `404.html` | 312 | `[PLACEHOLDER_PHONE]` | `<i class="fa-solid fa-phone me-2" aria-hidden="true"></i>[PLACEHOLDER_PHONE]` |
| `404.html` | 313 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: phone (tel:), legal entity name and registration number (CIN / LLPIN) -->` |
| `404.html` | 324 | `CLIENT INPUT NEEDED` | `<!-- CLIENT INPUT NEEDED: legal entity name and corporate registration number (CIN / LLPIN) -->` |
| `404.html` | 357 | `[PLACEHOLDER_NUMBER]` | `<a href="https://wa.me/[PLACEHOLDER_NUMBER]?text=Hi%20Geniebag%2C%20I%27d%20like%20to%20discuss%20an%20HR%20compliance%2` |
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
