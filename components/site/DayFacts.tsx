import Link from 'next/link';
import { AppLink } from './SiteChrome';
import CloseRail from './CloseRail';
import { questions } from './faq-questions';

const principles = [
  ['Fixed time holds', 'A visit at 9 does not move because the list is full. The day works around what is already true.'],
  ['Nothing quietly disappears', 'What cannot fit carries to tomorrow with its time still on it. Carried, not deleted.'],
  ['The day is the source of truth', 'Jobs, meetings and travel attach to the day. They do not become separate systems to maintain.'],
] as const;

/** The close of the day: the facts, plainly, in the same night. */
export default function DayFacts() {
  return (
        <section className="day-close" id="close">
      <CloseRail />
      <p className="day-close-kicker mono" data-reveal>
        The close · 18:00
      </p>
      <h2 data-reveal>Know what fits.</h2>
      <p className="day-close-lede" data-reveal>
        Dokkit is a day instrument for real work. Capture the mess once. See what fits the hours
        you have. Let what does not fit carry, with a reason. Then let the day teach the next one.
      </p>

      <div className="day-close-actions" data-reveal>
        <AppLink className="btn">Try Dokkit</AppLink>
        <Link href="/how-it-works" className="day-close-link">
          See how it works ↗
        </Link>
      </div>

      <div className="day-principles">
        {principles.map(([title, body], index) => (
          <div className="day-principle" key={title} data-reveal>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>

      <div className="day-questions" data-reveal>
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

      <p className="day-close-foot mono" data-reveal>
        <span>Dokkit — know what fits</span>
        <a href="mailto:support@dokkit.space">support@dokkit.space</a>
      </p>
    </section>
  );
}
