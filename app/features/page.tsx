import type { Metadata } from 'next';
import { PageShell } from '@/components/site/PageShell';
import FeatureExplorer from '@/components/site/FeatureExplorer';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Today, capacity, carry, Reality Check, Jobs, Meetings, Travel, calendar sync and Patterns—the surfaces that help Dokkit fit how you work.',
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
      lead="Each surface exists to reduce mental load or make a better decision about what fits. Together they give you one clear view of the day and the work around it."
      indexItems={[{ href: '#explore', label: 'Explore every surface' }]}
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
    </PageShell>
  );
}
