import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site/PageShell';
import { tutorials } from '@/components/site/tutorials';
import { questions } from '@/components/site/faq-questions';
import './help.css';

export const metadata: Metadata = {
  title: 'Help',
  description:
    'Help for Dokkit: step-by-step tutorials for a real trade day, quick honest answers to common questions, and one form to send feedback, a bug or an idea.',
};

const featured = ['capture-anything', 'shape-your-day', 'offline-sync']
  .map((slug) => tutorials.find((tutorial) => tutorial.slug === slug))
  .filter((tutorial): tutorial is (typeof tutorials)[number] => Boolean(tutorial));

function DoorIcon({ name }: { name: 'tutorials' | 'faq' | 'contact' }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'tutorials') {
    return (
      <svg {...common}>
        <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15.5H7.5A2.5 2.5 0 0 0 5 21V5.5Z" />
        <path d="M5 18.5A2.5 2.5 0 0 1 7.5 16H19" />
        <path d="M9.5 8h5.5M9.5 11.5h4" />
      </svg>
    );
  }
  if (name === 'faq') {
    return (
      <svg {...common}>
        <path d="M4.5 5.5h15v10h-9l-5 3v-13Z" />
        <path d="M9.8 8.6a2.3 2.3 0 1 1 3.4 2c-.8.5-1.2 1-1.2 1.9" />
        <path d="M12 14.4h.01" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 6.5h16v10.5H8l-4 3V6.5Z" />
      <path d="M8 11h8M8 14h5" />
    </svg>
  );
}

export default function HelpPage() {
  return (
    <PageShell
      index="05"
      label="Help"
      title={
        <>
          Three doors.
          <br />
          <em>Pick the one you need.</em>
        </>
      }
      lead="Learn Dokkit with real walkthroughs written as a trade day, get quick honest answers, or tell us what to fix. No runaround."
      indexItems={[
        { href: '#doors', label: 'Tutorials, FAQ and contact' },
        { href: '#start', label: 'Start here' },
      ]}
    >
      <section className="pg-section" id="doors">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            01 — 03
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Help that fits <em>the day you are having.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              New to Dokkit? Follow a tutorial. Need an answer now? Read the FAQ. Found
              something wrong or have an idea? Send a message.
            </p>
          </div>
        </div>

        <div className="help-doors">
          <Link href="/help/tutorials" className="help-door" data-reveal="card">
            <div className="help-door-top">
              <span className="help-door-no">01 · Tutorials</span>
              <span className="help-door-icon">
                <DoorIcon name="tutorials" />
              </span>
            </div>
            <h2>Tutorials</h2>
            <p>
              Follow a normal trade day step by step: capture from the ute, move a wet-day job,
              run a client call, turn it into a job, keep the calendar honest, and work offline.
            </p>
            <ul className="help-door-meta">
              <li>{tutorials.length} walkthroughs</li>
              <li>About 2 minutes each</li>
            </ul>
            <span className="help-door-go">
              Open tutorials <span aria-hidden="true">→</span>
            </span>
          </Link>

          <Link href="/faq" className="help-door" data-reveal="card" data-reveal-delay="80">
            <div className="help-door-top">
              <span className="help-door-no">02 · FAQ</span>
              <span className="help-door-icon">
                <DoorIcon name="faq" />
              </span>
            </div>
            <h2>FAQ</h2>
            <p>
              Quick, honest answers: what Dokkit is, how it works on a phone, the Android
              download, offline use, your data, and how to get help.
            </p>
            <ul className="help-door-meta">
              <li>{questions.length} answers</li>
              <li>Search and filter</li>
            </ul>
            <span className="help-door-go">
              Read the FAQ <span aria-hidden="true">→</span>
            </span>
          </Link>

          <Link href="/contact" className="help-door" data-reveal="card" data-reveal-delay="160">
            <div className="help-door-top">
              <span className="help-door-no">03 · Contact</span>
              <span className="help-door-icon">
                <DoorIcon name="contact" />
              </span>
            </div>
            <h2>Contact / feedback</h2>
            <p>
              Send feedback, report a bug or share an idea. It goes straight to the support inbox
              with your email set as the reply address.
            </p>
            <ul className="help-door-meta">
              <li>Feedback</li>
              <li>Bug</li>
              <li>Idea</li>
            </ul>
            <span className="help-door-go">
              Send a message <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="pg-section" id="start">
        <div className="pg-section-head">
          <p className="pg-section-no" data-reveal="small">
            Start here
          </p>
          <div>
            <h2 data-reveal data-reveal-delay="50">
              Busy? <em>Try one of these first.</em>
            </h2>
            <p data-reveal data-reveal-delay="100">
              The three tutorials most owners open first. Each one follows a real job, not a
              feature list.
            </p>
          </div>
        </div>

        <ul className="help-start">
          {featured.map((tutorial) => (
            <li key={tutorial.slug}>
              <Link href={`/help/tutorials/${tutorial.slug}`}>
                <span>{tutorial.number}</span>
                <strong>{tutorial.title}</strong>
                <small>{tutorial.minutes} min</small>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/help/tutorials">
              <span>→</span>
              <strong>See all {tutorials.length} tutorials</strong>
              <small>Help</small>
            </Link>
          </li>
        </ul>
      </section>
    </PageShell>
  );
}
