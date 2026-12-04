# Go-live setup: enquiry form email

The PDF (page 19) says: *"Connect enquiry forms to the designated business inbox and confirm successful submission."*
The form and its email code are finished. This guide is for whoever has access to the accounts (Part C decision 6). Allow about 30 minutes, plus up to a few hours for DNS changes to take effect.

**Enquiries go to:** hr@geniebag.com (Part C decision 5)

---

## How it works

1. A visitor fills in the Business Enquiry Form on `/contact` and ticks the consent box.
2. The website's form handler (`api/contact.js`, running on Vercel) checks the fields.
3. It sends the enquiry to **hr@geniebag.com** using **Resend**, an email-sending service.
4. It sends the visitor a short "We received your enquiry" confirmation email.
5. The visitor sees "Enquiry Received!" on the page.

Today, step 3 uses Resend's test sender (`onboarding@resend.dev`), which only delivers to the Resend account owner. The steps below switch it to Geniebag's own sender.

---

## What you need

- [ ] Access to the **DNS settings** for **geniebag.com** (the domain of the email address). This is wherever the domain was bought or is managed: GoDaddy, Hostinger, Cloudflare or similar.
- [ ] Access to the **Vercel** project that hosts the website.
- [ ] A **Resend** account (free plan is enough to start: https://resend.com).

The sending domain is **geniebag.com** whatever website domain is chosen later (Part C decision 1), because the email address is `hr@geniebag.com`.

---

## Step 1: Resend account and API key

1. Sign in to Resend, or create an account with a Geniebag email address.
2. Go to **API Keys** → **Create API Key**. Name it `Geniebag website`, with permission **Sending access**.
3. Copy the key, which starts with `re_`. **Keep it private**: don't email it or paste it into the website code.

## Step 2: Verify geniebag.com in Resend

1. In Resend, go to **Domains** → **Add Domain** → enter `geniebag.com`.
2. Resend shows several DNS records: usually **MX**, **TXT (SPF)** and **TXT (DKIM)**, sometimes a **DMARC** suggestion.
3. Add each record exactly as shown at the domain's DNS provider.
   - **If geniebag.com already has email**, for example Google Workspace or Microsoft 365 for hr@geniebag.com, don't delete or change the existing MX records for the main domain. Resend's MX record goes on a sub-domain such as `send.geniebag.com`.
   - **If an SPF TXT record already exists**, merge Resend's include into it rather than adding a second SPF record. Ask whoever manages Geniebag's email if unsure.
4. Back in Resend, click **Verify**. It can take from a few minutes to a few hours. Wait until the domain shows **Verified**.

## Step 3: Settings in Vercel

In Vercel, open the project → **Settings** → **Environment Variables**. Add these three for the **Production** environment:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | the key from Step 1 |
| `CONTACT_TO` | `hr@geniebag.com` |
| `CONTACT_FROM` | `Geniebag Website <website@geniebag.com>` |

Optional: `LEADS_WEBHOOK_URL`, a Google Sheet web-app URL, to keep a log of every enquiry. See the comment at the top of `api/contact.js`.

Then go to **Deployments** → open the latest deployment → **Redeploy**, so the new settings take effect.

## Step 4: Live test (confirm successful submission)

On the live website, from a phone and from a computer:

- [ ] Open `/contact`, fill in all fields, tick consent, click **Request a Consultation**.
- [ ] The page shows **Enquiry Received!**
- [ ] **hr@geniebag.com** receives an email titled `[New Enquiry] <service>: <name> (<company>)` containing all 8 fields: name, company, designation, contact number, business email, country / location, service required and brief requirement.
- [ ] Replying to that email goes to the visitor's address.
- [ ] The visitor's address receives "We received your enquiry – Geniebag HR & Outsourcing Solutions".
- [ ] Submitting with an empty required field shows error messages and **sends nothing**.
- [ ] Check the hr@geniebag.com **spam folder** the first time. If the email landed there, re-check the Step 2 DNS records.

When all boxes are ticked, mark C6 as done in `Docs/Part_C_Publishing_Plan.md`.

---

## If something goes wrong

| What you see | Likely cause | Fix |
|---|---|---|
| "Our form is temporarily unavailable…" | `RESEND_API_KEY` missing | Step 3, then redeploy |
| "We could not send your enquiry just now…" | Domain not verified in Resend, or `CONTACT_FROM` not on geniebag.com | Step 2; check `CONTACT_FROM` |
| Email only arrives at the Resend account owner | Still using the test sender | Set `CONTACT_FROM` (Step 3) and redeploy |
| Email goes to spam | SPF/DKIM records missing or wrong | Re-check Step 2 records |
| "Too many enquiries from your connection" | Built-in limit of 5 enquiries per 10 minutes per visitor | Wait 10 minutes; this protects against spam |

Error details appear in Vercel → the project → **Logs**: search for `contact:`.
