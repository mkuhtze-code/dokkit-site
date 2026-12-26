/**
 * Pricing defaults and the OFFLINE fallback switch.
 *
 * The live control is the `site_pricing` row in the Docket Supabase project,
 * saved by the Dokkit admin page (/admin/pricing). The site reads that row at
 * runtime (with a short cache) and the row wins whenever it is there.
 *
 * PRICING_LIVE below is only the offline fallback: it applies when the
 * Supabase env vars are not set (for example local work without env). It is
 * NOT the main control. A fetch error, empty row or missing pricing_live
 * field always means hidden.
 *
 * The prices below are also the fallback when a live row is missing a price
 * field.
 */
export const PRICING_LIVE = false;

export type Pricing = {
  currency: string;
  trialDays: number;
  monthly: number;
  yearly: number;
};

export const DEFAULT_PRICING: Pricing = {
  currency: 'NZD',
  trialDays: 14,
  monthly: 12,
  yearly: 99,
};

/** Show a price as a plain number: 12 -> "12", 12.5 -> "12.50". */
export function formatPrice(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

/** Derived yearly figures, so cards, FAQ and home page always agree. */
export function priceSummary(pricing: Pricing) {
  const monthlyYear = pricing.monthly * 12;
  const saving = Math.max(0, monthlyYear - pricing.yearly);
  const savingPercent = monthlyYear > 0 ? Math.round((saving / monthlyYear) * 100) : 0;
  return { monthlyYear, saving, savingPercent };
}
