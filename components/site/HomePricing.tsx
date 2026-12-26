import Link from 'next/link';
import { AppLink } from './SiteChrome';
import { formatPrice, priceSummary, type Pricing } from '@/config/pricing';
import '@/app/pricing.css';

/** Short home page pricing section. Rendered only when pricing is live. */
export default function HomePricing({ pricing }: { pricing: Pricing }) {
  const { monthlyYear, saving, savingPercent } = priceSummary(pricing);
  const monthly = formatPrice(pricing.monthly);
  const yearly = formatPrice(pricing.yearly);

  return (
    <section className="home-pricing" id="pricing" aria-labelledby="home-pricing-title">
      <div className="home-inner">
        <header className="home-head">
          <p className="home-kicker mono" data-reveal="small">
            Pricing
          </p>
          <div className="home-head-grid">
            <h2 id="home-pricing-title" data-reveal data-reveal-delay="60">
              Free to start. <em>Simple from there.</em>
            </h2>
            <p className="home-lead" data-reveal data-reveal-delay="120">
              Stay on Free for as long as you like. Or try the Dokkit plan free for{' '}
              {pricing.trialDays} days, then ${monthly} a month or ${yearly} a
              year—and connect your own AI agent with your approval.
            </p>
          </div>
        </header>

        <div className="pricing-grid pricing-grid--compact">
          <article className="pricing-card" data-reveal="card" data-tilt>
            <span className="pricing-spot" aria-hidden="true" />
            <p className="pricing-plan mono">Free</p>
            <p className="pricing-price">
              <span className="pricing-amount">$0</span>
              <span className="pricing-interval">free to start</span>
            </p>
            <p className="pricing-line">
              Capture in seconds from your phone, see what fits Today, and carry what does not fit.
            </p>
          </article>

          <article className="pricing-card pricing-card--emphasis" data-reveal="card" data-reveal-delay="80" data-tilt>
            <span className="pricing-spot" aria-hidden="true" />
            <p className="pricing-plan mono">
              Dokkit plan <span className="pricing-trial-tag">{pricing.trialDays} day free trial</span>
            </p>
            <p className="pricing-price">
              <span className="pricing-amount">${monthly}</span>
              <span className="pricing-interval">
                {pricing.currency} / month
                <br />or ${yearly} / year
              </span>
            </p>
            <p className="pricing-line">
              Jobs, Meetings, Travel, calendar sync and the agent link. Yearly saves $
              {formatPrice(saving)} against $
              {formatPrice(monthlyYear)} on monthly—about {savingPercent}% off.
            </p>
          </article>
        </div>

        <div className="home-pricing-actions" data-reveal="small">
          <AppLink className="btn btn-steel">Try Dokkit</AppLink>
          <Link href="/pricing" className="home-more">
            See pricing ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
