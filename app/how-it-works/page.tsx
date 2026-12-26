import type { Metadata } from 'next';
import { PageShell } from '@/components/site/PageShell';
import ThinkingDemo from '@/components/site/ThinkingDemo';
import PeriodBoardDemo from '@/components/site/PeriodBoardDemo';
import ReshuffleDemo from '@/components/site/ReshuffleDemo';
import RealityCheckDemo from '@/components/site/RealityCheckDemo';
import PatternsSnapshot from '@/components/site/PatternsSnapshot';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'Capture the day in seconds from your phone, see what fits, check reality, and let Dokkit learn—built for small trade firms.',
};

const steps = [
  {
    title: 'Get it out of your head',
    body: 'Capture quotes, jobs, meetings, callbacks, follow-ups and reminders—without ceremony. One line is enough, from the phone or quick capture on Android. Dokkit holds it so you do not have to.',
    second: 'Repeated work is recognised as you type, so a familiar job arrives with its usual shape.',
  },
  {
    title: 'See what fits today',
    body: 'Today is arranged into Morning, Midday, Afternoon and Evening. Each period shows the work that belongs there.',
    second:
      'The focused view brings load and available capacity into view, while the rest of the day stays visible so you can judge what still fits.',
  },
  {
    title: 'Act, wait, or carry',
    body: 'Finish what belongs. Let the rest wait or move with a clear reason—not a guilt score.',
    second: 'Work that usually moves shifts forward. Same-day anchors stay where they are.',
  },
  {
    title: 'Check reality',
    body: 'When the day ends, or when you are ready, Reality Check compares the plan with what happened.',
    second: 'Planned time, real time, and what moved—recorded once, plainly.',
  },
  {
    title: 'Dokkit learns quietly',
    body: 'Durations, carry habits and patterns update in the background. Next day’s plan gets a little closer to you.',
    second: 'No model to train. No score to chase. Just a better starting point.',
  },
] as const;

const visuals = [ThinkingDemo, PeriodBoardDemo, ReshuffleDemo, RealityCheckDemo, PatternsSnapshot];

export default function HowItWorksPage() {
  return (
    <PageShell
      index="01"
      label="How it works"
      title={
        <>
          Less holding.
          <br />
          <em>Clearer decisions.</em>
        </>
      }
      lead="Built for small trade firms. Dokkit helps you carry less, decide what fits around today’s jobs and callbacks—then learns from reality instead of intention alone."
      indexItems={[
        { href: '#capture', label: 'Capture' },
        { href: '#fit', label: 'Fit' },
        { href: '#carry', label: 'Carry' },
        { href: '#check', label: 'Check reality' },
        { href: '#learn', label: 'Learn' },
      ]}
    >
      <section className="pg-section pg-section--statement" id="the-day">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            The idea
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              A list knows what you have. <em>Not what fits.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Your day is not a collection of independent tasks. It is a moving set of promises,
              places, conversations and work competing for the same finite hours. Dokkit gives
              those pieces one place to make sense—then keeps that picture honest as the day
              changes.
            </p>
          </div>
        </div>
      </section>

      <section className="pg-section" id="loop">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            01 — 05
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              The loop, in order.
            </h2>
            <p data-reveal data-reveal-delay="100">
              Five steps. Each one exists to reduce what you carry or improve the next decision.
            </p>
          </div>
        </div>

        {steps.map((step, index) => {
          const Visual = visuals[index];
          const id = ['capture', 'fit', 'carry', 'check', 'learn'][index];
          return (
            <article className="pg-step" id={id} key={step.title}>
              <div className="pg-step-copy">
                <p className="pg-step-no" data-reveal="small">
                  Step {String(index + 1).padStart(2, '0')}
                </p>
                <h3 data-reveal data-reveal-delay="40">
                  {step.title}
                </h3>
                <p data-reveal data-reveal-delay="90">
                  {step.body}
                </p>
                <p data-reveal data-reveal-delay="140">
                  {step.second}
                </p>
              </div>
              <div className="pg-step-visual" data-reveal="device" data-reveal-delay="60">
                <Visual />
              </div>
            </article>
          );
        })}
      </section>

      <section className="pg-section pg-section--statement">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            The principle
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Structure without pretending.
            </h2>
            <p data-reveal data-reveal-delay="100">
              Planning should be useful because it reflects reality—not because it looks
              complete. Fixed time stays fixed. Flexible work finds room. Nothing quietly
              disappears.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
