'use client';

import { useState } from 'react';
import {
  PRICING,
  PRICING_MONTHLY_YEAR,
  PRICING_YEARLY_SAVING,
  PRICING_YEARLY_SAVING_PERCENT,
} from '@/config/pricing';
import { AppLink } from './SiteChrome';

type Billing = 'monthly' | 'yearly';

const FREE_ITEMS = [
  'Capture in seconds from your phone',
  'Today shaped around the day you actually have',
  'Tasks, quotes and reminders out of your head in one line',
  'Honest capacity—even when work has no time on it',
  'Selective carry with clear reasons',
  'Reality Check and learning from what happened',
  'Android app with home screen widgets and quick capture',
] as const;

const PAID_ITEMS = [
  'Everything in Free',
  'Jobs — multi-day work in one place',
  'Meetings — people, place and follow-ups against the job',
  'Travel — trips, stops and what fits around time away',
  'Calendar sync — your commitments count toward what fits',
  'Agent connection — agents help at capture, what-next and reschedule, and read or write your day only with your approval',
] as const;

/** Monthly and yearly prices for the paid plan, with the trial stated up front. */
export default function PricingCards() {
  const [billing, setBilling] = useState<Billing>('monthly');
  const price = billing === 'monthly' ? PRICING.monthly : PRICING.yearly;
  const interval = billing === 'monthly' ? 'month' : 'year';
  const billed = billing === 'monthly' ? 'Billed monthly' : 'Billed once a year';

  return (
    <div className="pricing-grid">
      <section className="pricing-card" aria-labelledby="pricing-free-title" data-reveal="card">
        <span className="pricing-spot" aria-hidden="true" />
        <div className="pricing-card-head">
          <p className="pricing-plan mono">Free to start</p>
          <h3 id="pricing-free-title">The day you have</h3>
          <p className="pricing-price">
            <span className="pricing-amount">$0</span>
            <span className="pricing-interval">free, no card needed</span>
          </p>
          <p className="pricing-line">
            Start on Dokkit for free and stay on Free as long as you like. Free is real Dokkit,
            not a cut-down demo.
          </p>
        </div>
        <ul className="pricing-list">
          {FREE_ITEMS.map((item) => (
            <li key={item}>
              <i aria-hidden="true">✓</i>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <AppLink className="btn btn-ghost pricing-cta">Start free</AppLink>
      </section>

      <section
        className="pricing-card pricing-card--emphasis"
        aria-labelledby="pricing-paid-title"
        data-reveal="card"
        data-reveal-delay="80"
      >
        <span className="pricing-spot" aria-hidden="true" />
        <div className="pricing-card-head">
          <p className="pricing-plan mono">
            Dokkit plan <span className="pricing-trial-tag">{PRICING.trialDays} day free trial</span>
          </p>
          <h3 id="pricing-paid-title">Your whole day, with the agent link</h3>

          <div className="pricing-toggle" role="group" aria-label="Choose billing">
            <button
              type="button"
              className={billing === 'monthly' ? 'is-active' : undefined}
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={billing === 'yearly' ? 'is-active' : undefined}
              aria-pressed={billing === 'yearly'}
              onClick={() => setBilling('yearly')}
            >
              Yearly
              <small>Save {PRICING_YEARLY_SAVING_PERCENT}%</small>
            </button>
          </div>

          <p className="pricing-price">
            <span className="pricing-amount">${price}</span>
            <span className="pricing-interval">
              {PRICING.currency} / {interval}
            </span>
          </p>
          <p className="pricing-line">
            Try everything for {PRICING.trialDays} days. After the trial it is ${PRICING.monthly} a
            month, or ${PRICING.yearly} a year. Cancel before the trial ends and you are not
            charged.
          </p>
          <p className="pricing-saving">
            {billed}. Yearly is ${PRICING.yearly} instead of ${PRICING_MONTHLY_YEAR}—save $
            {PRICING_YEARLY_SAVING} a year, about 30% off.
          </p>
        </div>
        <ul className="pricing-list">
          {PAID_ITEMS.map((item, index) => (
            <li key={item} className={index === PAID_ITEMS.length - 1 ? 'is-agent' : undefined}>
              <i aria-hidden="true">✓</i>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <AppLink className="btn btn-steel pricing-cta">Start {PRICING.trialDays} day free trial</AppLink>
      </section>
    </div>
  );
}
