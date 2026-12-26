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
 * Prices match the live app billing: NZD, 14 day free trial, then $12/month or
 * $99/year. The legal pages (app/terms and app/privacy) show the same amounts.
 * If these prices change, update the legal pages too.
 */
export const PRICING_LIVE = false;

export const PRICING = {
  /** Matches the live app billing, which charges in New Zealand dollars. */
  currency: 'NZD',
  trialDays: 14,
  monthly: 12,
  yearly: 99,
} as const;

export const PRICING_MONTHLY_YEAR = PRICING.monthly * 12;
export const PRICING_YEARLY_SAVING = PRICING_MONTHLY_YEAR - PRICING.yearly;
export const PRICING_YEARLY_SAVING_PERCENT = Math.round(
  (PRICING_YEARLY_SAVING / PRICING_MONTHLY_YEAR) * 100
);
