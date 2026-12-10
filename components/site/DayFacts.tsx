import Link from 'next/link';
import { AppLink } from './SiteChrome';
import VerticalClose from './VerticalClose';
import { questions } from './faq-questions';

/** The close of the day: the day turned vertical, then the facts, plainly. */
export default function DayFacts() {
  return (
    <>
      <VerticalClose />

      <section className="day-close" id="close">
        <div className="day-close-actions" data-reveal>
          <AppLink className="btn">Try Dokkit</AppLink>
          <Link href="/how-it-works" className="day-close-link">
            See how it works ↗
          </Link>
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

        <p className="day-close-foot mono">
          <span>Dokkit — know what fits</span>
          <a href="mailto:support@dokkit.space">support@dokkit.space</a>
        </p>
      </section>
    </>
  );
}
