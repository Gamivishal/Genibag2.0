/*
 * Contact form endpoint (Vercel serverless function): POST /api/contact
 *
 * Sends internal notification + visitor acknowledgement via Resend (https://resend.com)
 * and optionally logs each lead (status: "New") to LEADS_WEBHOOK_URL (e.g. Google Sheets webhook).
 *
 * Environment variables (see .env.example):
 *   RESEND_API_KEY     required.
 *   CONTACT_TO         optional, default "hr@geniebag.com".
 *   CONTACT_FROM       optional, default "Geniebag Website <onboarding@resend.dev>".
 *   LEADS_WEBHOOK_URL  optional, Google Sheets Apps Script Web App URL for durable lead logging.
 *
 * Lightweight Lead Store (Google Sheets via Apps Script):
 *   Create a Sheet with headers: Timestamp, Status, Name, Company, Designation, Phone, Email,
 *   Location, Service, Message
 *   and deploy a simple Apps Script doPost(e) { var s = SpreadsheetApp.getActiveSheet();
 *   var d = JSON.parse(e.postData.contents); s.appendRow([d.timestamp, d.status, d.name, ...]); }.
 */

const DEFAULT_TO = "hr@geniebag.com";
const DEFAULT_FROM = "Geniebag Website <onboarding@resend.dev>";
const FALLBACK_EMAIL = "hr@geniebag.com";
const GENIEBAG_PHONE = "+91 98250 22616";

const LIMITS = {
    name: 100,
    company: 150,
    designation: 120,
    phone: 40,
    email: 200,
    location: 150,
    service: 150,
    message: 5000,
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^[+\d\s().-]+$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map();

function rateLimited(ip) {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);
    return recent.length > RATE_MAX;
}

function clean(value, max) {
    if (Array.isArray(value)) value = value.join(", ");
    return String(value == null ? "" : value).trim().slice(0, max);
}

function oneLine(value) {
    return value.replace(/[\r\n]+/g, " ");
}

function wantsJson(req) {
    return String((req.headers && req.headers.accept) || "").includes("application/json");
}

function parseBody(req) {
    const body = req.body;
    if (!body) return {};
    if (typeof body === "object") return body;
    try {
        return JSON.parse(body);
    } catch (_) {
        return Object.fromEntries(new URLSearchParams(String(body)));
    }
}

function htmlPage(title, text, ok) {
    const colour = ok ? "#14263D" : "#B42318";
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${title} – Geniebag HR &amp; Outsourcing Solutions</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F4F6F8;font-family:Inter,Arial,sans-serif;color:#14263D;padding:16px;box-sizing:border-box}
main{max-width:480px;background:#fff;border:1px solid #E3E7EC;border-top:4px solid ${colour};border-radius:12px;padding:32px;box-shadow:0 10px 30px rgba(20,38,61,.08)}
h1{font-size:24px;margin:0 0 12px}p{color:#46566A;line-height:1.6;margin:0 0 24px}
a{display:inline-block;background:#B84D16;color:#fff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:700}
</style></head>
<body><main><h1>${title}</h1><p>${text}</p><a href="/contact">Back to Geniebag</a></main></body></html>`;
}

function reply(req, res, status, ok, message) {
    if (wantsJson(req)) {
        res.status(status).json(ok ? { ok: true } : { ok: false, error: message });
        return;
    }
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(status).send(
        ok
            ? htmlPage("Thank you", "We have received your enquiry and will get back to you shortly.", true)
            : htmlPage("Your enquiry was not sent", message, false)
    );
}

module.exports = async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return reply(req, res, 405, false, "Please use the contact form.");
    }

    const data = parseBody(req);

    // Honeypot: bots that fill company_website receive silent 200.
    if (clean(data.company_website, 200) !== "") {
        return reply(req, res, 200, true);
    }

    const ip = String((req.headers && req.headers["x-forwarded-for"]) || "").split(",")[0].trim() || "unknown";
    if (rateLimited(ip)) {
        return reply(req, res, 429, false,
            `Too many enquiries from your connection. Please try again later or email ${FALLBACK_EMAIL}.`);
    }

    const name = oneLine(clean(data.name, LIMITS.name));
    const company = oneLine(clean(data.company, LIMITS.company));
    const designation = oneLine(clean(data.designation, LIMITS.designation));
    const phone = oneLine(clean(data.phone, LIMITS.phone));
    const email = oneLine(clean(data.email, LIMITS.email));
    const location = oneLine(clean(data.location, LIMITS.location));
    const service = oneLine(clean(data.service, LIMITS.service));
    const message = clean(data.message, LIMITS.message);
    const consent = clean(data.consent, 10) === "yes";

    const phoneDigits = phone.replace(/\D/g, "");
    const phoneValid = Boolean(phone) && PHONE_CHARS_RE.test(phone) && phoneDigits.length >= 7 && phoneDigits.length <= 15;

    const problems = [];
    if (!name) problems.push("your name");
    if (!company) problems.push("your company");
    if (!phoneValid) problems.push("a valid contact number (7 to 15 digits)");
    if (!EMAIL_RE.test(email)) problems.push("a valid business email address");
    if (!location) problems.push("your country or location");
    if (!service) problems.push("the service you need");
    if (!message) problems.push("a brief description of your requirement");
    if (!consent) problems.push("your consent to be contacted");
    if (problems.length) {
        return reply(req, res, 400, false, `Please provide ${problems.join(", ")} and try again.`);
    }

    const submittedAt = new Date().toISOString();
    const leadRecord = {
        timestamp: submittedAt,
        status: "New",
        name,
        company,
        designation: designation || "-",
        phone,
        email,
        location,
        service,
        message,
    };

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        console.error("contact: RESEND_API_KEY is not set");
        return reply(req, res, 500, false,
            `Our form is temporarily unavailable. Please reach us on WhatsApp (${GENIEBAG_PHONE}) or email ${FALLBACK_EMAIL}.`);
    }

    const rawTo = process.env.CONTACT_TO && !process.env.CONTACT_TO.includes("[PLACEHOLDER") ? process.env.CONTACT_TO : DEFAULT_TO;
    const to = rawTo.split(",").map((s) => s.trim()).filter(Boolean);
    const from = process.env.CONTACT_FROM || DEFAULT_FROM;

    const text = [
        "New Business Enquiry",
        "",
        `Status:          ${leadRecord.status}`,
        `Timestamp:       ${leadRecord.timestamp}`,
        `Name:            ${leadRecord.name}`,
        `Company:         ${leadRecord.company}`,
        `Designation:     ${leadRecord.designation}`,
        `Contact number:  ${leadRecord.phone}`,
        `Business email:  ${leadRecord.email}`,
        `Country/location: ${leadRecord.location}`,
        `Service required: ${leadRecord.service}`,
        "",
        "Brief requirement:",
        leadRecord.message,
        "",
        "Consent to be contacted: yes",
    ].join("\n");

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                from,
                to,
                reply_to: email,
                subject: `[New Enquiry] ${service}: ${name} (${company})`,
                text,
            }),
        });
        if (!response.ok) {
            console.error("contact: Resend responded", response.status, await response.text());
            return reply(req, res, 502, false,
                `We could not send your enquiry just now. Please try again or email ${FALLBACK_EMAIL}.`);
        }

        // Instant acknowledgement email to the enquirer (best-effort)
        try {
            await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
                body: JSON.stringify({
                    from,
                    to: [email],
                    reply_to: to[0] || FALLBACK_EMAIL,
                    subject: "We received your enquiry – Geniebag HR & Outsourcing Solutions",
                    text: [
                        `Hi ${name},`,
                        "",
                        "Thank you for contacting Geniebag. We have received your enquiry and will get back to you shortly.",
                        "",
                        `Company: ${company}`,
                        `Service required: ${service}`,
                        "",
                        `Phone: ${GENIEBAG_PHONE}`,
                        `Email: ${FALLBACK_EMAIL}`,
                        "Your information is kept confidential.",
                        "",
                        "Warm regards,",
                        "Geniebag HR & Outsourcing Solutions",
                        "304, Aniket Complex, C.G. Road, Ahmedabad – 380009, Gujarat, India",
                    ].filter(Boolean).join("\n"),
                }),
            });
        } catch (ackErr) {
            console.warn("contact: acknowledgement email skipped", ackErr);
        }

        // Durable Lead Log: optional Google Sheets / webhook + structured Vercel log
        console.info("LEAD_LOG", JSON.stringify(leadRecord));
        const webhookUrl = process.env.LEADS_WEBHOOK_URL;
        if (webhookUrl) {
            try {
                await fetch(webhookUrl, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(leadRecord),
                });
            } catch (hookErr) {
                console.warn("contact: LEADS_WEBHOOK_URL failed", hookErr);
            }
        }
    } catch (err) {
        console.error("contact: send failed", err);
        return reply(req, res, 502, false,
            `We could not send your enquiry just now. Please try again or email ${FALLBACK_EMAIL}.`);
    }

    return reply(req, res, 200, true);
};
