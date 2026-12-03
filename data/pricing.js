/**
 * Indicative Package Pricing (Services Page)
 *
 * Set SHOW_INDICATIVE_PRICING to true and provide verified starting ranges
 * when ready to publish indicative pricing.
 * When SHOW_INDICATIVE_PRICING is false, the Services page renders only
 * "Custom quote based on employee strength".
 */
module.exports = {
  SHOW_INDICATIVE_PRICING: false,
  packages: {
    healthCheck: "", // "[TO BE PROVIDED BY CLIENT]" e.g. "₹25,000"
    comprehensiveAudit: "", // "[TO BE PROVIDED BY CLIENT]" e.g. "₹65,000"
    governanceSupport: "", // "[TO BE PROVIDED BY CLIENT]" e.g. "₹30,000 / month"
  },
};
