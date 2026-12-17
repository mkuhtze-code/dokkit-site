import type { Metadata } from 'next';
import { PageShell } from '@/components/site/PageShell';
import FeatureExplorer from '@/components/site/FeatureExplorer';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Today, capacity, carry, Reality Check, Jobs, Meetings, Travel and Patterns—the surfaces that help Dokkit fit how you work.',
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
              Nine parts of one day. Choose one on the left to see what it does with real
              sample work.
            </p>
          </div>
        </div>
        <FeatureExplorer />
      </section>

      <section className="pg-section pg-section--statement">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Roadmap
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              What is not here yet.
            </h2>
            <p data-reveal data-reveal-delay="100">
              Calendar sync (Microsoft) is on the roadmap and not fully available. Dokkit is
              designed to work alongside the calendar you already use. Until sync ships,
              commitments are placed by hand—and still hold their place in the day.
            </p>
          </div>
        </div>
        <p className="pg-note" data-reveal="small">
          <b>No hidden claims.</b>
          <span>
            Features are listed here only when the product does them today. The rest is named
            as roadmap, plainly.
          </span>
        </p>
      </section>
    </PageShell>
  );
}
