import Link from 'next/link';
import { AppLink } from './SiteChrome';
import VerticalClose from './VerticalClose';
import { questions } from './faq-questions';

const PIECES = [
  {
    no: '01',
    name: 'Honest capacity',
    line: 'The day never looks emptier than it is',
    body: 'Estimates are optional. When they are missing, Dokkit uses what it has learned, so a full day looks full before you start fitting work into it.',
  },
  {
    no: '02',
    name: 'Selective carry',
    line: 'What usually moves, moves',
    body: 'When the day is full, work that usually moves shifts forward with a clear reason. Same-day anchors stay protected, and nothing disappears quietly.',
  },
  {
    no: '03',
    name: 'Reality Check',
    line: 'The plan meets what happened',
    body: 'Plans are hypotheses. Reality Check compares the plan with what actually happened, quietly, without turning the evening into admin.',
  },
  {
    no: '04',
    name: 'Jobs',
    line: 'Multi-day work stays in one place',
    body: 'A job sits over its tasks: remaining effort, what is on today, and what comes next. One thread, no second copy to maintain.',
  },
];

const STEPS = [
  {
    no: '01',
    title: 'Capture once',
    body: 'One line is enough. Dokkit holds the work so you do not have to.',
  },
  {
    no: '02',
    title: 'See what fits',
    body: 'Fixed time holds. Flexible work takes the room that is really left.',
  },
  {
    no: '03',
    title: 'Carry the rest',
    body: 'What cannot fit moves to tomorrow with its time still on it.',
  },
];

/** The lower half of the homepage: the close, the pieces, the loop, the facts. */
export default function DayFacts() {
  return (
    <>
      <VerticalClose />

      <section className="home-pieces" aria-labelledby="home-pieces-title">
        <p className="home-kicker mono">What it holds</p>
        <div className="home-pieces-head">
          <h2 id="home-pieces-title">
            One day. <em>Every part of it.</em>
          </h2>
          <p>
            Dokkit is not a list with a calendar bolted on. Each surface exists to reduce what you
            carry or to make a better decision about what fits.
          </p>
        </div>
        <ul className="home-pieces-grid">
          {PIECES.map((piece) => (
            <li key={piece.no}>
              <span className="home-piece-no mono">{piece.no}</span>
              <h3>{piece.name}</h3>
              <p className="home-piece-line">{piece.line}</p>
              <p className="home-piece-body">{piece.body}</p>
            </li>
          ))}
        </ul>
        <Link href="/features" className="home-more">
          Every surface ↗
        </Link>
      </section>

      <section className="home-loop" aria-labelledby="home-loop-title">
        <div className="home-loop-copy">
          <p className="home-kicker mono">How it works</p>
          <h2 id="home-loop-title">
            Three moves, <em>then the day.</em>
          </h2>
          <p className="home-loop-lede">
            No setup ritual. No system to feed. The work goes in, the day answers, and the plan
            stays honest as the hours change.
          </p>
          <Link href="/how-it-works" className="home-more">
            See how it works ↗
          </Link>
        </div>
        <ol className="home-loop-steps">
          {STEPS.map((step) => (
            <li key={step.no}>
              <span className="mono">{step.no}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="day-close" id="close">
        <div className="day-close-top">
          <p className="day-close-kicker mono">The close</p>
          <h2>Start with the day you have.</h2>
          <p className="day-close-lede">
            Capture the mess once. See what fits the hours you really have. Let what does not fit
            carry, with a reason.
          </p>
          <div className="day-close-actions">
            <AppLink className="btn">Try Dokkit</AppLink>
            <Link href="/how-it-works" className="day-close-link">
              See how it works ↗
            </Link>
          </div>
        </div>

        <div className="day-questions">
          <div>
            <p className="day-close-kicker mono">No mystery</p>
            <h3>Built for real work.</h3>
            <Link href="/faq" className="day-questions-more">
              Every question ↗
            </Link>
          </div>
          <div className="day-questions-list">
            {questions.slice(0, 6).map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>

        <p className="day-close-foot mono">
          <span>Dokkit — know what fits</span>
          <a href="mailto:support@dokkit.space">support@dokkit.space</a>
        </p>
      </section>
    </>
  );
}
