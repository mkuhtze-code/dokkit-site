import { cache } from 'react';
import { DEFAULT_PRICING, PRICING_LIVE, type Pricing } from '@/config/pricing';

export type PricingSetting = {
  live: boolean;
  pricing: Pricing;
};

const FALLBACK_URL = 'https://mmxazcmhckngolecgyxw.supabase.co';
const SELECT = 'pricing_live,monthly_price,yearly_price,trial_days,currency,updated_at';
const CACHE_MS = 60_000;
const FETCH_TIMEOUT_MS = 4000;

const HIDDEN: PricingSetting = { live: false, pricing: DEFAULT_PRICING };
/** Used only when Supabase is not configured at all (offline fallback). */
const OFFLINE: PricingSetting = { live: PRICING_LIVE, pricing: DEFAULT_PRICING };

type Cached = { setting: PricingSetting; expires: number };
let memoryCache: Cached | null = null;

function env(name: string): string {
  return (process.env[name] ?? '').trim();
}

function positiveNumber(value: unknown, fallback: number): number {
  const parsed = typeof value === 'string' ? Number(value) : typeof value === 'number' ? value : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/** Turn the REST response into a setting. Missing fields fall back safely. */
function parseRow(data: unknown): PricingSetting | null {
  if (!Array.isArray(data) || data.length === 0) return null;
  const row = data[0];
  if (!row || typeof row !== 'object') return null;

  const record = row as Record<string, unknown>;
  const live = record.pricing_live === true;
  const currency =
    typeof record.currency === 'string' && record.currency.trim()
      ? record.currency.trim().toUpperCase()
      : DEFAULT_PRICING.currency;
  const trialDays = Math.round(
    positiveNumber(record.trial_days, DEFAULT_PRICING.trialDays)
  );
  const monthly = positiveNumber(record.monthly_price, DEFAULT_PRICING.monthly);
  const yearly = positiveNumber(record.yearly_price, DEFAULT_PRICING.yearly);

  return { live, pricing: { currency, trialDays, monthly, yearly } };
}

async function fetchSetting(): Promise<PricingSetting> {
  const anonKey = env('NEXT_PUBLIC_SUPABASE_ANON_KEY');
  if (!anonKey) return OFFLINE;

  const base = (env('NEXT_PUBLIC_SUPABASE_URL') || FALLBACK_URL).replace(/\/$/, '');
  const url = `${base}/rest/v1/site_pricing?id=eq.1&select=${SELECT}`;

  try {
    const response = await fetch(url, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        Accept: 'application/json',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) return HIDDEN;

    const setting = parseRow(await response.json()) ?? HIDDEN;
    memoryCache = { setting, expires: Date.now() + CACHE_MS };
    return setting;
  } catch {
    // Never crash the site because the setting could not be read.
    // Do not cache a failure, so the next request tries again.
    return HIDDEN;
  }
}

/**
 * Read the pricing setting at runtime, cached for about a minute.
 * Any read failure, empty row or missing pricing_live field means hidden.
 */
export const getPricingSetting = cache(async (): Promise<PricingSetting> => {
  if (memoryCache && memoryCache.expires > Date.now()) return memoryCache.setting;
  return fetchSetting();
});
