import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site/PageShell';
import FaqExplorer from '@/components/site/FaqExplorer';
import { questions } from '@/components/site/faq-questions';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Straight answers about Dokkit: what it is, using it on a phone, the Android download, offline use, your data, learning, calendar sync and how to get help.',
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
      lead="Straight answers about what Dokkit is, how it works on a phone, offline use, your data and the day itself. Search it, or filter by topic."
      indexItems={[{ href: '#questions', label: 'Read the questions' }]}
    >
      <section className="pg-section" id="questions">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            01 — {String(questions.length).padStart(2, '0')}
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Ask it plainly. <em>Answered the same way.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              No sales copy. Plain answers, with nothing dressed up.
            </p>
          </div>
        </div>
        <FaqExplorer />
        <p className="pg-note pg-note--after" data-reveal="small">
          <b>Still unsure?</b>
          <span>
            Follow a <Link href="/help/tutorials">tutorial</Link>, send a message on the{' '}
            <Link href="/contact">contact page</Link>, or write to{' '}
            <a href="mailto:support@dokkit.space">support@dokkit.space</a>. A person reads it.
          </span>
        </p>
      </section>
    </PageShell>
  );
}
