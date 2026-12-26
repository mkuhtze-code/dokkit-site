import type { Metadata } from 'next';
import { PageShell } from '@/components/site/PageShell';
import FeatureExplorer from '@/components/site/FeatureExplorer';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Today, capacity, carry, Reality Check, Jobs, Meetings, Travel, calendar sync, Patterns and the agent connection—the surfaces that keep a small trade firm’s day on track.',
};

export default function FeaturesPage() {
  return (
    <PageShell
      index="02"
      label="Features"
      title={
        <>
          Built around
          <br />
          <em>the day you have.</em>
        </>
      }
      lead="Built for small trade firms: quotes, jobs, meetings, callbacks, follow-ups and reminders, captured in seconds from your phone. Each surface reduces mental load or helps you decide what fits."
      indexItems={[
        { href: '#explore', label: 'Explore every surface' },
        { href: '#agents', label: 'Agent connection' },
      ]}
    >
      <section className="pg-section" id="explore">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            01 — 09
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Pick a surface. <em>See it work.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Nine parts of one day. Choose a surface to see what it does with real sample work.
            </p>
          </div>
        </div>
        <FeatureExplorer />
      </section>

      <section className="pg-section pg-section--statement">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Calendars
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Your calendar, <em>in the day.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Calendar sync is live. Connect your calendar and its commitments show on the day
              and count toward what fits. Dokkit works alongside the calendar you already use.
            </p>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--statement" id="agents">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Agents
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              No chat box. <em>An agent link when you want one.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              Dokkit has no AI chat inside the app. The paid plan adds an agent connection: an AI
              agent you already use can help at capture, what-next and reschedule. The agent asks
              Dokkit for your day state with your approval, and reads or writes your day only with
              your approval.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
