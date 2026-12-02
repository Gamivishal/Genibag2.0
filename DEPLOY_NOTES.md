# Geniebag Solutions — Deployment & Maintenance Notes

## 1. Vercel Environment Variables
Set these in **Vercel Dashboard → Project Settings → Environment Variables** (see `.env.example`):

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | **Yes** | Resend API key (`re_...`) for `/api/contact` transactional emails. |
| `CONTACT_TO` | **Yes** | Internal recipient email(s), comma-separated (e.g. `info@geniebag.com`). |
| `CONTACT_FROM` | Recommended | Verified Resend sender (e.g. `Geniebag Website <website@geniebag.com>`). |
| `LEADS_WEBHOOK_URL` | Optional | Google Sheets / Apps Script webhook URL to append each lead (`status: "New"`). |

## 2. Keeping Shared Layout in Sync
Header, offcanvas menu, skip link, closing CTA banner, footer, and floating WhatsApp button are managed centrally in `scripts/sync-shared.js`.

After editing `scripts/sync-shared.js`, run:
```bash
npm run sync
```
This updates all 8 HTML files (`index.html`, `about.html`, `service.html`, `service-details.html`, `case-studies.html`, `faq.html`, `contact.html`, `404.html`).

## 3. Testing the Contact Form After Deploy
`npm run dev` serves static HTML/CSS/JS only and does **not** run `/api/contact`. After deploying to Vercel:
1. Open `/contact` and submit an empty/invalid form to verify inline validation.
2. Submit a valid test enquiry and confirm:
   - The success screen appears (`"Enquiry Received!"`).
   - An internal notification email arrives at `CONTACT_TO` with `[New Lead] HR Readiness Call`.
   - An instant acknowledgement email arrives at the test enquirer's inbox.
   - If `LEADS_WEBHOOK_URL` is set, a new row with `status: "New"` is recorded (and `LEAD_LOG` appears in Vercel Function Logs).
3. Test `/service` → `"Book Comprehensive HR Audit"` → `/contact?package=Comprehensive%20HR%20Audit#contact-form` to verify the package chip preselects.
