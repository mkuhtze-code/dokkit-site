import Link from 'next/link';
import { AppLink } from './SiteChrome';
import {
  PRICING,
  PRICING_MONTHLY_YEAR,
  PRICING_YEARLY_SAVING,
} from '@/config/pricing';
import '@/app/pricing.css';

/** Short home page pricing section. Rendered only when PRICING_LIVE is true. */
export default function HomePricing() {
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
              {PRICING.trialDays} days, then ${PRICING.monthly} a month or ${PRICING.yearly} a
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
              Dokkit plan <span className="pricing-trial-tag">{PRICING.trialDays} day free trial</span>
            </p>
            <p className="pricing-price">
              <span className="pricing-amount">${PRICING.monthly}</span>
              <span className="pricing-interval">
                {PRICING.currency} / month
                <br />or ${PRICING.yearly} / year
              </span>
            </p>
            <p className="pricing-line">
              Jobs, Meetings, Travel, calendar sync and the agent link. Yearly saves $
              {PRICING_YEARLY_SAVING} against $
              {PRICING_MONTHLY_YEAR} on monthly—about 30% off.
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
