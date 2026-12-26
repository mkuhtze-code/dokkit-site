import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site/PageShell';
import { tutorials } from '@/components/site/tutorials';
import '../help.css';

export const metadata: Metadata = {
  title: 'Tutorials',
  description:
    'Six short walkthroughs of Dokkit, written as a day in a small trade business: capture, shape the day, run a client call, turn it into a job, keep the calendar honest, and work offline.',
};

export default function TutorialsPage() {
  return (
    <PageShell
      index="05"
      label="Tutorials"
      title={
        <>
          A trade day,
          <br />
          <em>step by step.</em>
        </>
      }
      lead="Real walkthroughs for a busy owner. Each one follows a normal day at a small trade firm, takes about two minutes, and opens the matching screen in the Dokkit app."
      indexItems={[
        { href: '#walkthroughs', label: 'All six walkthroughs' },
        { href: '/faq', label: 'FAQ' },
        { href: '/contact', label: 'Contact' },
      ]}
    >
      <section className="pg-section" id="walkthroughs">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            01 — {String(tutorials.length).padStart(2, '0')}
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Pick the part of the day <em>you want to sort.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              No feature tours and no jargon. Plain words, short steps, and a real job behind each
              one.
            </p>
          </div>
        </div>

        <ul className="tut-grid">
          {tutorials.map((tutorial, index) => (
            <li key={tutorial.slug} data-reveal="card" data-reveal-delay={String(index * 60)}>
              <Link
                href={`/help/tutorials/${tutorial.slug}`}
                className="tut-card"
                data-number={tutorial.number}
              >
                <div className="tut-card-top">
                  <span className="tut-card-no">Tutorial {tutorial.number}</span>
                  <span className="tut-time">{tutorial.minutes} min</span>
                </div>
                <h2>{tutorial.title}</h2>
                <p className="tut-card-promise">{tutorial.promise}</p>
                <p className="tut-card-when">
                  <b>When you’d use this</b>
                  {tutorial.when}
                </p>
                <span className="tut-card-go">
                  Open walkthrough <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="pg-note pg-note--after" data-reveal="small">
          <b>Need a quick answer?</b>
          <span>
            Read the <Link href="/faq">FAQ</Link>, or <Link href="/contact">send us a message</Link>.
            A person reads every one.
          </span>
        </p>
      </section>
    </PageShell>
  );
}
