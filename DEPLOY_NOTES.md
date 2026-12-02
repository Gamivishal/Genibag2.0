# Geniebag Solutions — Deployment & Maintenance Notes

## 1. Source vs. Generated Assets
- **Source files (edit these):**
  - Shared layout partials: `scripts/sync-shared.js`
  - CSS sources: `assets/css/*.css` (`geniebag-theme.css`, `home-v2.css`, `about-v2.css`, `services-v2.css`, `case-studies-v2.css`, `faq-v2.css`, `contact.css`, `legacy-sections.css`, `main.css`, vendor CSS)
  - JS sources: `assets/js/*.js` (`main.js`, `about.js`, `contact.js`, vendor JS)
- **Generated files (do not edit directly):**
  - `assets/dist/site.min.css` (PurgeCSS + esbuild minified bundle of base/vendor/legacy/theme CSS)
  - `assets/dist/*.min.css` and `assets/dist/*.min.js` (minified page CSS & `core.min.js`)

## 2. Review vs. Launch Mode (`scripts/site-config.js`)
Site-wide contact details, logo paths, package pricing, and `MODE` live in `scripts/site-config.js`:
- `MODE: "review"` *(default)* — Shows clearly labelled `[SAMPLE - REPLACE WITH REAL CLIENT DATA]` case studies and `[PLACEHOLDER]` proof/testimonial slots for stakeholder review. Empty contact/pricing/booking fields are still omitted so no broken links or `₹[PLACEHOLDER]` strings appear.
- `MODE: "launch"` — Hides all unverified `[PLACEHOLDER]`, `[SAMPLE]`, and `[CONFIRM]` blocks, removes `Case Studies` from nav/footer when `hasRealCaseStudies` is `false`, and adds `noindex` to `case-studies.html`.

To switch modes or update contact details:
1. Edit `scripts/site-config.js`.
2. Run:
```bash
npm run sync          # Injects shared header, offcanvas, skip link, CTA, footer, and mode blocks
npm run build:assets  # Purges unused CSS, minifies CSS & JS into assets/dist/, and links them in HTML
```

## 3. Vercel Environment Variables
Set these in **Vercel Dashboard → Project Settings → Environment Variables** (see `.env.example`):

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | **Yes** | Resend API key (`re_...`) for `/api/contact` transactional emails. |
| `CONTACT_TO` | **Yes** | Internal recipient email(s), comma-separated (e.g. `info@geniebag.com`). |
| `CONTACT_FROM` | Recommended | Verified Resend sender (e.g. `Geniebag Website <website@geniebag.com>`). |
| `LEADS_WEBHOOK_URL` | Optional | Google Sheets / Apps Script webhook URL to append each lead (`status: "New"`). |

## 4. Testing the Contact Form After Deploy
`npm run dev` serves static files only and does **not** run `/api/contact`. After deploying to Vercel:
1. Open `/contact` and submit an empty/invalid form to verify inline validation (`novalidate` + `contact.js` errors).
2. Submit a valid test enquiry and confirm:
   - The success screen appears (`"Enquiry Received!"`).
   - An internal notification email arrives at `CONTACT_TO` with `[New Lead] HR Readiness Call`.
   - An instant acknowledgement email arrives at the test enquirer's inbox.
   - If `LEADS_WEBHOOK_URL` is set, a new row with `status: "New"` is recorded (and `LEAD_LOG` appears in Vercel Function Logs).
3. Test `/service` → `"Book Comprehensive HR Audit"` → `/contact?package=Comprehensive%20HR%20Audit#contact-form` to verify the package chip preselects.
