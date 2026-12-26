import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/site/PageShell';
import PricingCards from '@/components/site/PricingCards';
import { PhoneFrame } from '@/components/site/DeviceFrames';
import { formatPrice, priceSummary } from '@/config/pricing';
import { getPricingSetting } from '@/lib/pricing-setting';
import '../pricing.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { live, pricing } = await getPricingSetting();
  return {
    title: 'Pricing',
    description:
      `Free to start, or a ${pricing.trialDays} day free trial of the Dokkit plan—then ` +
      `$${formatPrice(pricing.monthly)} a month or $${formatPrice(pricing.yearly)} a year. ` +
      'Clear plans, no small print.',
    robots: live ? { index: true, follow: true } : { index: false, follow: false },
  };
}

function buildAnswers(pricing: { currency: string; trialDays: number; monthly: number; yearly: number }) {
  const { monthlyYear, saving } = priceSummary(pricing);
  const monthly = formatPrice(pricing.monthly);
  const yearly = formatPrice(pricing.yearly);
  const trial = pricing.trialDays;

  return [
    {
      question: `What happens after the ${trial} day free trial?`,
      answer: `You choose monthly or yearly and the plan continues at $${monthly} a month or $${yearly} a year. If you cancel before the trial ends, you are not charged.`,
    },
    {
      question: 'Can I stay on Free?',
      answer: 'Yes. Free is a real plan, not a countdown. You can use it for as long as you like, with no card needed.',
    },
    {
      question: 'How do I cancel?',
      answer: 'Cancel at any time from Account → Billing. Cancelling stops the next payment, and your paid features stay until the end of the period you paid for.',
    },
    {
      question: 'Is there AI chat inside the app?',
      answer: 'No. Dokkit has no AI chat box. The paid plan adds an agent connection so an agent you already use can help at capture, what-next and reschedule. The agent asks Dokkit for your day state with your approval, and changes your day only with your approval.',
    },
    {
      question: 'How is the yearly price worked out?',
      answer: `Monthly is $${monthly}, so a year on monthly is $${formatPrice(monthlyYear)}. Yearly is $${yearly}, which saves $${formatPrice(saving)} a year—about ${priceSummary(pricing).savingPercent}% off.`,
    },
    {
      question: 'Which currency am I charged in?',
      answer: `Prices are shown in ${pricing.currency}. Tax may apply where required. The price is confirmed at checkout before you pay.`,
    },
  ];
}

export default async function PricingPage() {
  const { live, pricing } = await getPricingSetting();
  if (!live) notFound();

  const answers = buildAnswers(pricing);
  const monthly = formatPrice(pricing.monthly);
  const yearly = formatPrice(pricing.yearly);

  return (
    <PageShell
      index="05"
      label="Pricing"
      title={
        <>
          Free to start.
          <br />
          <em>Trial the full day.</em>
        </>
      }
      lead={`Use Dokkit free for as long as you like, or try the Dokkit plan free for ${pricing.trialDays} days. Then it is $${monthly} a month or $${yearly} a year, with the agent link included.`}
      indexItems={[
        { href: '#plans', label: 'Plans' },
        { href: '#agent', label: 'Agent connection' },
        { href: '#questions', label: 'Questions' },
      ]}
    >
      <section className="pg-section" id="plans">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Plans
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Free to start. <em>No gotchas.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              One free plan and one paid plan. No lock-in. Cancel any time from Account → Billing.
            </p>
          </div>
        </div>

        <PricingCards pricing={pricing} />

        <p className="pg-note pricing-note" data-reveal="small">
          <b>Plain terms.</b>
          <span>
            Free never expires. The {pricing.trialDays} day free trial is for the Dokkit plan: if
            you cancel before it ends you pay nothing. Prices are in {pricing.currency} and tax may
            apply. Questions? Write to{' '}
            <a href="mailto:support@dokkit.space">support@dokkit.space</a>.
          </span>
        </p>
      </section>

      <section className="pg-section pg-section--statement" id="agent">
        <div className="pricing-agent">
          <div className="pricing-agent-copy">
            <p className="pg-section-no" data-reveal="small">
              Dokkit plan
            </p>
            <h2 data-reveal data-reveal-delay="50">
              No chat box. <em>An agent link when you want one.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Dokkit has no AI chat inside the app. The paid plan adds an agent connection: an AI
              agent you already use can help at three moments of the day.
            </p>
            <ul className="pricing-agent-points">
              <li data-reveal="small" data-reveal-delay="140">
                <b>Capture</b>
                <span>Read out the day and let the agent put it into Dokkit.</span>
              </li>
              <li data-reveal="small" data-reveal-delay="200">
                <b>What next</b>
                <span>Ask what still fits around the fixed holds in your day.</span>
              </li>
              <li data-reveal="small" data-reveal-delay="260">
                <b>Reschedule</b>
                <span>Move work when the day changes, with the reason kept.</span>
              </li>
            </ul>
            <p className="pricing-agent-rule" data-reveal="small" data-reveal-delay="320">
              <b>Your approval, every time.</b>
              <span>
                The agent asks Dokkit for your day state with your approval, and writes only with
                your approval.
              </span>
            </p>
          </div>

          <div className="pricing-agent-visual" data-pointer>
            <span className="pricing-glow" aria-hidden="true" />
            <svg
              className="pricing-orbits"
              viewBox="0 0 460 520"
              fill="none"
              aria-hidden="true"
              focusable="false"
              data-reveal="draw"
            >
              <ellipse className="pricing-orbit pricing-orbit--one" cx="230" cy="260" rx="214" ry="244" pathLength={1} />
              <ellipse className="pricing-orbit pricing-orbit--two" cx="230" cy="260" rx="166" ry="188" pathLength={1} />
              <circle className="pricing-orbit-dot" cx="230" cy="16" r="4" />
              <circle className="pricing-orbit-dot pricing-orbit-dot--late" cx="396" cy="388" r="3" />
            </svg>
            <div className="pricing-phone px-layer" style={{ '--speed': '-26px' } as React.CSSProperties}>
              <div className="tilt-frame tilt-frame--side" data-tilt>
                <PhoneFrame
                  variant="bezel"
                  src="/screenshots/today-phone.png"
                  alt="Dokkit Today on a phone, showing time left, the day rail and the Capture button"
                  width={360}
                  height={800}
                  sizes="(max-width: 700px) 58vw, 232px"
                  reveal
                />
              </div>
            </div>
            <p className="home-figure-label" data-reveal="small" data-reveal-delay="180">
              Today · captured on the phone, shaped across the day
            </p>
          </div>
        </div>
      </section>

      <section className="pg-section" id="questions">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Questions
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              The billing, <em>in plain words.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Trial, monthly, yearly, cancellation and the agent link. Nothing hidden in fine print.
            </p>
          </div>
        </div>
        <div className="fq-list pricing-faq">
          {answers.map((item) => (
            <details className="fq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
