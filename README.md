# Geniebag HR & Outsourcing Solutions

Official website for **Geniebag HR & Outsourcing Solutions**, Ahmedabad.

> **"People. Processes. Performance."**

Content and design source: `Docs/Geniebag_Website_Content_and_Design_Guide.pdf`. Plans: `Docs/Part_A_Content_Plan.md` (copy), `Docs/Part_B_Design_Plan.md` (design) and `Docs/Part_C_Publishing_Plan.md` (publishing).

**Design system (Part B):** navy `#14263D`, burnt orange `#B84D16`, slate `#46566A`, soft grey `#F4F6F8`; Manrope headings and Inter body text, self-hosted in `assets/fonts/`. Colour and font tokens live at the top of `assets/css/geniebag-theme.css`; the final component rules are in its "PART B DESIGN SYSTEM" block. Never put orange text on navy.

---

## How the site is built

The site is static HTML. Most pages are **generated**, so do not edit them by hand:

| What you want to change | Where to change it |
|---|---|
| Page wording (home, about, services, industries, global presence, clients, careers, privacy notice) | `data/site-content.js` |
| Layout of those pages | `scripts/build-pages.js` + `assets/css/pages-v3.css` |
| Header, menu, footer, CTA band, WhatsApp button | `scripts/sync-shared.js` |
| Email, phone, address, WhatsApp, **site URL / final domain** | `scripts/site-config.js` (`siteUrl` drives canonical links, sharing tags, sitemap, robots.txt and structured data) |
| Redirects for retired pages | `REDIRECTS` in `scripts/sync-shared.js` (writes `vercel.json`) + `_redirects` + `.htaccess` |
| Hero photos (Home, About, Careers, HR Audit), currently TEMPORARY placeholders | `heroImage` in `data/site-content.js` + file in `assets/img/photos/` |
| Contact page and its form | `contact.html` (edited by hand), `assets/js/contact.js`, `api/contact.js` |

Then run:

```bash
npm run build   # generate pages -> sync shared parts, SEO tags, structured data, sitemap -> purge/minify CSS & JS, subset icon fonts
npm run dev     # local server on http://localhost:3000 (clean URLs)
```

## Pages

- `index.html`: Home
- `about.html`: About Us (mission, vision, values, why Geniebag)
- `service.html`: All services
- Service pages: `recruitment-staffing`, `international-recruitment`, `business-process-outsourcing`, `hr-outsourcing-payroll`, `hr-compliance-audit`, `organisational-advisory-training`, `hr-technology-virtual-hr`
- `industries.html`, `global-presence.html`, `clients.html`, `careers.html`, `contact.html`
- `privacy-notice.html`: Privacy Notice (**DRAFT**, needs Geniebag approval; `privacy.draft` in `data/site-content.js`)
- `404.html`
- Permanent redirects: `/service-details` and `/faq` → `/hr-compliance-audit`, `/case-studies` → `/clients`

## Other folders

- `api/contact.js`: Business enquiry form endpoint (Vercel function, sends to hr@geniebag.com via Resend). Go-live steps: `Docs/Go_Live_Email_Setup.md`
- `Docs/`: Source documents, guides and plans
- `assets/`: CSS, JavaScript, fonts and images (client logos in `assets/img/clients/`)
- `_demo_templates_archive/`: Archived original template demo pages (on the unused-files list: `Docs/Unused_Files_For_Approval.md`)

## Speed (Part C)

The build keeps the downloads small: shared CSS about 134 KB (unused template rules purged), JavaScript about 121 KB (jQuery + mobile menu + site script only), icon fonts cut to the ~50 icons in use (about 7 KB). If you add an icon class or a new CSS class, just run `npm run build`; the purge and the icon subset pick it up from the pages.
