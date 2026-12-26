/**
 * PRICING SWITCH — one line to reveal pricing.
 *
 * While PRICING_LIVE is false the pricing page returns 404, is left out of the
 * sitemap, the main nav, the footer, search and the home page, and is marked
 * noindex. No prices appear anywhere on the live site.
 *
 * Set PRICING_LIVE to true to publish pricing: it adds the Pricing nav link,
 * the short home page pricing section, the sitemap and footer entries, the
 * search entry, and makes /pricing live.
 *
 * Before flipping it: update the old USD $6 wording in app/terms/page.tsx
 * (sections 1, 5 and 10) and app/privacy/page.tsx (section 3, Payments) so the
 * legal pages match these prices.
 */
export const PRICING_LIVE = false;

export const PRICING = {
  /** The repo's legal pages already price Dokkit in USD, so the page stays in USD. */
  currency: 'USD',
  trialDays: 14,
  monthly: 12,
  yearly: 99,
} as const;

export const PRICING_MONTHLY_YEAR = PRICING.monthly * 12;
export const PRICING_YEARLY_SAVING = PRICING_MONTHLY_YEAR - PRICING.yearly;
export const PRICING_YEARLY_SAVING_PERCENT = Math.round(
  (PRICING_YEARLY_SAVING / PRICING_MONTHLY_YEAR) * 100
);
