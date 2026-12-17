import Link from 'next/link';
import { AppLink } from './SiteChrome';
import { PhoneFrame } from './DeviceFrames';
import { questions } from './faq-questions';

type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const HOLDS: {
  no: string;
  name: string;
  line: string;
  body: string;
  shot: Shot;
}[] = [
  {
    no: '01',
    name: 'The day',
    line: 'Fixed time holds. The rest finds room.',
    body: 'Capacity, periods and the day rail show what the hours can really hold, before you commit to anything.',
    shot: {
      src: '/screenshots/day-rail-phone.png',
      alt: 'Dokkit Calendar day screen on a phone, with a clash notice, the week strip and the day rail',
      width: 390,
      height: 844,
    },
  },
  {
    no: '02',
    name: 'Tasks',
    line: 'Capture the mess once.',
    body: 'Say or type it. Dokkit turns it into work on Today, with durations that get closer to true as you go.',
    shot: {
      src: '/screenshots/task-accepted-phone.png',
      alt: 'Dokkit Today on a phone, with task cards in the morning list and a day rail',
      width: 390,
      height: 844,
    },
  },
  {
    no: '03',
    name: 'Jobs',
    line: 'Multi-day work in one place.',
    body: 'A job sits over its tasks: remaining effort, what is on today, and what comes next.',
    shot: {
      src: '/screenshots/jobs-phone.png',
      alt: 'Dokkit Jobs screen on a phone, showing open work and the jobs with work today',
      width: 360,
      height: 800,
    },
  },
  {
    no: '04',
    name: 'Meetings',
    line: 'People, place and next steps.',
    body: 'Meetings sit on the day with their fixed time, the person and the actions that come out of them.',
    shot: {
      src: '/screenshots/meetings-phone.png',
      alt: 'Dokkit Meetings screen on a phone, showing meetings ahead and fixed time today',
      width: 360,
      height: 800,
    },
  },
  {
    no: '05',
    name: 'Travel',
    line: 'Routes and stops stay with the plan.',
    body: 'A trip shows its stops and travel time on the day, so the gap it takes is real.',
    shot: {
      src: '/screenshots/travel-phone.png',
      alt: 'Dokkit Travel screen on a phone, showing an active trip and its stops',
      width: 360,
      height: 800,
    },
  },
  {
    no: '06',
    name: 'Teams',
    line: 'Hand work to your crew.',
    body: 'Push a task to a team member. They accept, do it and report back, and both days stay true.',
    shot: {
      src: '/screenshots/teams-phone.png',
      alt: 'Dokkit Today on a phone, showing a task pushed to the owner by a team member',
      width: 390,
      height: 844,
    },
  },
];

const STEPS = [
  {
    no: '01',
    title: 'Capture',
    body: 'Speak or type the day as it comes. No forms and no filing first.',
  },
  {
    no: '02',
    title: 'Today',
    body: 'See what fits the hours you really have. Fixed time holds and flexible work packs around it.',
  },
  {
    no: '03',
    title: 'Done',
    body: 'Close the day. Reality Check compares the plan with what happened, and what did not fit carries with a reason.',
  },
];

const TEAM_POINTS = [
  'Push a task to a team member from your day.',
  'They accept or decline it on their phone.',
  'They mark it done and report back as they go.',
  'Owners see every crew member’s day in one place.',
];

const TRUST = [
  {
    title: 'Private by default',
    body: 'No feed, no ads, no social layer. Dokkit opens on your day, not on someone else’s.',
    href: null,
    linkLabel: null,
  },
  {
    title: 'Your data stays yours',
    body: 'Export it, or delete your account when you want. The privacy note is written in plain words.',
    href: '/privacy',
    linkLabel: 'Read the privacy note',
  },
  {
    title: 'Works on the phone',
    body: 'Open it in the browser or add it to your home screen. Capture between jobs with one thumb.',
    href: '/how-it-works',
    linkLabel: 'See how it works',
  },
] as const;

function TrustIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" />
        <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
        <circle cx="12" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3.5 5 6v5.4c0 4.2 2.9 7.4 7 9.1 4.1-1.7 7-4.9 7-9.1V6l-7-2.5Z" />
        <path d="m9.2 12.1 2 2 3.6-3.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="2.6" />
      <path d="M10.5 18h3" />
      <path d="M10 6h4" />
    </svg>
  );
}

/** The lower half of the homepage: what it holds, how it works, teams, trust and the close. */
export default function DayFacts() {
  return (
    <>
      <section className="home-holds" aria-labelledby="home-pieces-title">
        <div className="home-inner">
          <header className="home-head">
            <p className="home-kicker mono" data-reveal="small">
              What it holds
            </p>
            <div className="home-head-grid">
              <h2 id="home-pieces-title" data-reveal data-reveal-delay="60">
                One day. <em>Every part of it.</em>
              </h2>
              <p className="home-lead" data-reveal data-reveal-delay="120">
                Dokkit is not a list with a calendar bolted on. Each surface exists to reduce what you
                carry or to make a better decision about what fits.
              </p>
            </div>
          </header>

          <ul className="home-holds-grid">
            {HOLDS.map((piece, index) => (
              <li
                key={piece.no}
                className="home-hold"
                data-reveal="card"
                data-reveal-delay={(index % 3) * 80}
              >
                <div className="home-hold-copy">
                  <span className="home-piece-no mono">{piece.no} / 06</span>
                  <h3>{piece.name}</h3>
                  <p className="home-piece-line">{piece.line}</p>
                  <p className="home-piece-body">{piece.body}</p>
                </div>
                <div className="home-hold-shot">
                  <PhoneFrame
                    src={piece.shot.src}
                    alt={piece.shot.alt}
                    width={piece.shot.width}
                    height={piece.shot.height}
                    sizes="(max-width: 700px) 96px, (max-width: 980px) 180px, 156px"
                  />
                </div>
              </li>
            ))}
          </ul>

          <Link href="/features" className="home-more" data-reveal="small">
            Every surface ↗
          </Link>
        </div>
      </section>

      <section className="home-how" aria-labelledby="home-how-title">
        <div className="home-inner home-how-grid">
          <div className="home-how-copy">
            <p className="home-kicker mono" data-reveal="small">
              How it works
            </p>
            <h2 id="home-how-title" data-reveal data-reveal-delay="50">
              Capture. Today. <em>Done.</em>
            </h2>
            <p className="home-lead" data-reveal data-reveal-delay="100">
              No setup ceremony. Put the day in, see what fits the hours you have, then close it
              honestly.
            </p>

            <ol className="home-steps">
              {STEPS.map((step, index) => (
                <li key={step.no} data-reveal data-reveal-delay={index * 70}>
                  <span
                    className="home-step-no mono"
                    data-reveal="pop"
                    data-reveal-delay={index * 70 + 60}
                  >
                    {step.no}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link href="/how-it-works" className="home-more" data-reveal="small">
              See how it works ↗
            </Link>
          </div>

          <div className="home-how-visual">
            <PhoneFrame
              src="/screenshots/month-phone.png"
              alt="Dokkit Calendar month screen on a phone, showing layers for tasks, meetings, jobs and travel"
              width={390}
              height={844}
              sizes="(max-width: 700px) 64vw, 250px"
              reveal
            />
            <p className="home-figure-label mono" data-reveal="small" data-reveal-delay="160">
              Calendar · month and layers
            </p>
          </div>
        </div>
      </section>

      <section className="home-teams" aria-labelledby="home-teams-title">
        <div className="home-inner home-teams-layout">
          <div className="home-teams-copy">
            <p className="home-kicker mono" data-reveal="small">
              Teams
            </p>
            <h2 id="home-teams-title" data-reveal data-reveal-delay="50">
              The day, shared <em>with the crew.</em>
            </h2>
            <p className="home-lead" data-reveal data-reveal-delay="100">
              Send a task to someone on your team. It lands in their Today as an offer. They accept
              it, do it and report back, and both days stay true.
            </p>

            <ul className="home-team-points">
              {TEAM_POINTS.map((point, index) => (
                <li key={point} data-reveal="small" data-reveal-delay={index * 60}>
                  {point}
                </li>
              ))}
            </ul>

            <Link href="/features" className="home-more" data-reveal="small">
              All features ↗
            </Link>
          </div>

          <div className="home-team-phones">
            <div data-reveal="device" data-reveal-delay="80">
              <PhoneFrame
                src="/screenshots/task-card-phone.png"
                alt="Dokkit Today on a phone, with a new task offer and Accept and Decline buttons"
                width={390}
                height={844}
                sizes="(max-width: 700px) 44vw, 190px"
              />
              <p className="home-figure-label mono">New task offer</p>
            </div>
            <div data-reveal="device" data-reveal-delay="200">
              <PhoneFrame
                src="/screenshots/task-accepted-phone.png"
                alt="Dokkit Today on a phone, with an accepted team task added to the morning list"
                width={390}
                height={844}
                sizes="(max-width: 700px) 44vw, 190px"
              />
              <p className="home-figure-label mono">Accepted into Today</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-trust" aria-label="Why Dokkit">
        <div className="home-inner">
          <ul className="home-trust-grid">
            {TRUST.map((item, index) => (
              <li key={item.title} data-reveal="card" data-reveal-delay={index * 70}>
                <span className="home-trust-icon" aria-hidden="true">
                  <TrustIcon index={index} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.href && item.linkLabel ? (
                  <Link href={item.href} className="home-trust-link">
                    {item.linkLabel} ↗
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="day-close close-band" id="close">
        <div className="home-inner">
          <div className="day-close-top">
            <p className="day-close-kicker mono" data-reveal="small">
              The close
            </p>
            <h2 data-reveal data-reveal-delay="50">
              Start with the day you have.
            </h2>
            <p className="day-close-lede" data-reveal data-reveal-delay="100">
              Capture the mess once. See what fits the hours you really have. Let what does not fit
              carry, with a reason.
            </p>
            <div className="day-close-actions" data-reveal data-reveal-delay="150">
              <AppLink className="btn btn-steel">Try Dokkit</AppLink>
              <Link href="/how-it-works" className="day-close-link">
                See how it works ↗
              </Link>
            </div>
          </div>

          <div className="day-questions" id="faq" data-reveal data-reveal-delay="80">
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
        </div>
      </section>
    </>
  );
}
