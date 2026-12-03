/**
 * Central site configuration for Geniebag Solutions.
 * Switch MODE between "review" (shows clearly labelled sample/placeholder blocks)
 * and "launch" (hides all unverified samples/placeholders and sets case-studies noindex),
 * then run: npm run sync && npm run build:assets
 */
module.exports = {
  MODE: "launch", // "review" | "launch"
  logo: "assets/img/logo/Logo2.webp",
  logoLight: "assets/img/logo/Logo2.webp", // Swap to light-on-dark logo file when provided
  email: "info@geniebag.com",
  hrEmail: "hr@geniebag.com",
  phone: "+91 98250 22616", // e.g. "+91 98250 22616"
  whatsappNumber: "919825022616", // e.g. "919825022616" (digits only, no +)
  bookingLink: "", // e.g. "https://calendly.com/..."
  businessHours: "", // e.g. "Mon - Fri, 9:30 AM - 6:30 PM IST"
  linkedinUrl: "", // e.g. "https://www.linkedin.com/company/geniebag-solutions/"
  founderLinkedinUrl: "",
  hasRealCaseStudies: false,
  pricing: {
    healthCheck: "",
    comprehensiveAudit: "",
    governanceSupport: "",
  },
};
