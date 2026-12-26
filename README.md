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

## Key pages

| Path | Content |
|------|---------|
| `/` | Homepage |
| `/privacy` | Privacy Policy (NZ + AU / US / CA) |
| `/terms` | Terms of Service |
| `/faq` | FAQ |
| `/how-it-works`, `/features`, `/about` | Product story |
| `/pricing` | Pricing page — hidden until `PRICING_LIVE` in `config/pricing.ts` is `true` |

## Pricing switch

Pricing is controlled by one flag in [`config/pricing.ts`](config/pricing.ts): `PRICING_LIVE`.

- `false` (current): `/pricing` returns 404, is `noindex`, and is left out of the nav, footer, search, sitemap and home page.
- `true`: publishes `/pricing`, adds the Pricing nav link and footer/search entries, adds the sitemap entry, and renders the short pricing section on the home page.

Pricing is in NZD and matches the app billing: 14 day free trial, then $12/month or $99/year. The legal pages (`app/terms/page.tsx` section 5 and 10, `app/privacy/page.tsx` section 3 Payments) show the same amounts. Update them together if prices change.

Support: support@dokkit.space

## Related

Application repository: `mkuhtze-code/task-manager`
