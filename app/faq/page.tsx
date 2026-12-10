import type { Metadata } from 'next';
import { PageShell } from '@/components/site/PageShell';
import FaqExplorer from '@/components/site/FaqExplorer';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'What problem Dokkit solves, how capture and Today work, learning, and what is still on the roadmap—answered plainly.',
};

export default function FaqPage() {
  return (
    <PageShell
      index="04"
      label="Questions"
      title={
        <>
          What you need to know
          <br />
          <em>before you trust it.</em>
        </>
      }
      lead="Straight answers about the problem Dokkit solves, how the day works, and what is still on the roadmap. Search it, or filter by topic."
      indexItems={[{ href: '#questions', label: 'Read the questions' }]}
    >
      <section className="pg-section" id="questions">
        <div className="pg-section-head">
          <p className="pg-section-no">01 — 13</p>
          <div>
            <h2>Ask it plainly. <em>Answered the same way.</em></h2>
            <p>No sales copy. If something is not built yet, it says so.</p>
          </div>
        </div>
        <FaqExplorer />
        <p className="pg-note" style={{ marginTop: '2rem' }}>
          <b>Still unsure?</b>
          <span>
            Write to <a href="mailto:support@dokkit.space">support@dokkit.space</a>. A person
            reads it.
          </span>
        </p>
      </section>
    </PageShell>
  );
}
