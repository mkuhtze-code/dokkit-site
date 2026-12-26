# dokkit.space — marketing site

Public website for [Dokkit](https://dokkit.space): the day for small trade firms (1–5 person trade businesses in New Zealand and Australia).

## Stack

- Next.js (App Router)
- Deployed on Vercel
- Product app is separate (`task-manager`); this site rewrites `/app` to the app origin

## Local

```bash
npm install
npm run dev
```

## Production env (Vercel)

| Variable | Purpose |
|----------|---------|
| `DOKKIT_APP_ORIGIN` | App base URL **without** trailing slash (e.g. `https://task-manager-xxx.vercel.app`). Used to rewrite `/app` → application. |
| `NEXT_PUBLIC_SUPABASE_URL` | Docket Supabase project URL (`https://mmxazcmhckngolecgyxw.supabase.co`). Used to read the pricing setting. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Docket Supabase **anon** key (never a service role key). Used to read the pricing setting. |

## Key pages

| Path | Content |
|------|---------|
| `/` | Homepage |
| `/privacy` | Privacy Policy (NZ + AU / US / CA) |
| `/terms` | Terms of Service |
| `/faq` | FAQ |
| `/help` | Help hub — Tutorials, FAQ and Contact doors |
| `/help/tutorials`, `/help/tutorials/[slug]` | Six real-day tutorials with app links |
| `/contact` | Feedback, bug reports and ideas — posts to the app's `/app/api/contact` endpoint (CONTACT_INBOX via the Resend helper in `task-manager`) |
| `/how-it-works`, `/features`, `/about` | Product story |
| `/pricing` | Pricing page — shown only when the live pricing setting is on |

## Tests

```bash
npm test
```

Vitest covers the Help pages, tutorial data, FAQ answers and the contact form. The form posts to `/app/api/contact`, which is rewritten to the app's existing contact endpoint; no contact API or email settings live in this repo.

## Pricing switch

Pricing is controlled by the `site_pricing` row (id = 1) in the Docket Supabase project, saved by the Dokkit admin page `/admin/pricing`.

- The site reads `GET <NEXT_PUBLIC_SUPABASE_URL>/rest/v1/site_pricing?id=eq.1&select=pricing_live,monthly_price,yearly_price,trial_days,currency,updated_at` at runtime with the anon key.
- The result is cached for about 60 seconds, so an admin toggle shows on the site within a minute without a redeploy.
- When `pricing_live` is `true`: `/pricing` returns 200 with `index, follow`, and the nav, footer, search, sitemap and home page pricing section appear. Prices (monthly, yearly, trial days, currency) come from the row everywhere they show.
- When `pricing_live` is `false`, or the fetch fails, or the row or field is missing: `/pricing` returns 404 and is `noindex`, and no links, prices, sitemap entry or search entry appear.
- `PRICING` in [`config/pricing.ts`](config/pricing.ts) holds the fallback prices (12 / 99 / 14 / NZD). `PRICING_LIVE` there is only an offline fallback when the Supabase env vars are not set. It is not the main control.

Pricing is in NZD and matches the app billing: 14 day free trial, then $12/month or $99/year. The legal pages (`app/terms/page.tsx` section 5 and 10, `app/privacy/page.tsx` section 3 Payments) show the same amounts. Update them together if prices change.

Support: support@dokkit.space

## Related

Application repository: `mkuhtze-code/task-manager`
