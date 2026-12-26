import type { Metadata } from 'next';
import { PageShell } from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Dokkit exists so small trade firms can carry less in their heads and make better decisions about what fits.',
};

const nots = [
  [
    'A chatbot you manage',
    'There is no AI chat inside the app. If you want an agent, the paid plan can connect one you already use, and it asks Dokkit for your day with your approval.',
  ],
  ['A scoreboard', 'Nothing is graded. A moved task is a decision, not a failure.'],
  ['Another system of record', 'Jobs, meetings and travel sit on the day, not beside it.'],
  ['A list to keep tidy', 'The day changes. The plan is allowed to change with it.'],
] as const;

export default function AboutPage() {
  return (
    <PageShell
      index="03"
      label="About Dokkit"
      title={
        <>
          Built because the list
          <br />
          <em>was never the hard part.</em>
        </>
      }
      lead="The hard part was knowing whether the work on it still belonged in the day that was actually unfolding."
      indexItems={[
        { href: '#why', label: 'Why it exists' },
        { href: '#principle', label: 'The principle' },
        { href: '#not', label: 'What it is not' },
        { href: '#where', label: 'Where it sits' },
      ]}
    >
      <section className="pg-section" id="why">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Why
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Real life does not follow the plan.
            </h2>
            <p data-reveal data-reveal-delay="100">
              Some things wait on someone else. Some jobs take longer than expected. A callback runs
              long, a visit moves, a quote takes another hour, a route changes, or something more
              important appears.
            </p>
          </div>
        </div>
        <div className="pg-columns">
          <p data-reveal data-reveal-delay="0">
            Dokkit was built around that simple fact. Instead of asking you to constantly
            reorganise your life to fit the tool, Dokkit is designed to understand what is
            happening, recognise what tends to happen, and help you see what actually fits.
          </p>
          <p data-reveal data-reveal-delay="70">
            It gives you somewhere to get things out of your head, a clearer view of what
            matters now, and a way to check plans against reality. When reality changes, Dokkit
            learns from it rather than treating the plan as something you failed to follow.
          </p>
          <p data-reveal data-reveal-delay="140">
            Dokkit isn’t trying to replace every tool you already use. It is a quieter layer
            underneath them—helping you decide what belongs in your day, what can wait, and what
            you can realistically take on.
          </p>
          <p data-reveal data-reveal-delay="210">
            The aim is simple: less to carry in your head, and plans that make more sense in the
            life you’re actually living.
          </p>
        </div>
        <p className="pg-origin" data-reveal="small">
          It began with a paper to-do list that sat just below a keyboard.
        </p>
      </section>

      <figure className="pg-pull" id="principle" data-reveal="quote">
        <p className="pg-section-no">The principle</p>
        <div>
          <blockquote>
            The day is the primary object. <em>Everything else is context.</em>
          </blockquote>
          <figcaption>One picture. Many lenses. Nothing duplicated.</figcaption>
        </div>
      </figure>

      <section className="pg-section" id="not">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            What it is not
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Four things Dokkit will not ask of you.
            </h2>
            <p data-reveal data-reveal-delay="100">
              These are boundaries, not features. They keep the tool quiet enough to use.
            </p>
          </div>
        </div>
        <ul className="pg-nots">
          {nots.map(([title, body], index) => (
            <li key={title} data-reveal="small" data-reveal-delay={index * 60}>
              <i aria-hidden="true">×</i>
              <span>
                <b>{title}.</b> {body}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pg-section pg-section--statement" id="where">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Where it sits
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Under the tools you already trust.
            </h2>
            <p data-reveal data-reveal-delay="100">
              Dokkit is not a replacement for your calendar, your notes or your job file. It is
              the layer that decides what belongs in the hours you have—and learns from what
              actually happened there.
            </p>
          </div>
        </div>
        <p className="pg-note" data-reveal="small">
          <b>Made for small trade firms.</b>
          <span>
            Roofers, builders, electricians, plumbers and similar firms of 1 to 5 people in New
            Zealand and Australia—days that move before you finish planning them.
          </span>
        </p>
      </section>
    </PageShell>
  );
}
