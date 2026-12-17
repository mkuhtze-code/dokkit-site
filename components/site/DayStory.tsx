import { PhoneFrame } from './DeviceFrames';
import { FIXED_DAY, formatClock, formatMinutes } from './day-sample';
import { capacityFromLayout } from './day-capacity';
import { DAY_MINUTES, layoutDay } from './day-plan';

function StoryIcon({ name }: { name: 'capture' | 'holds' | 'carry' }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (name) {
    case 'capture':
      return (
        <svg {...common}>
          <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-4 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5Z" />
          <path d="M8 9.5h8M8 12.5h5" />
        </svg>
      );
    case 'holds':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case 'carry':
      return (
        <svg {...common}>
          <path d="M5 7h11" />
          <path d="m13 4 3 3-3 3" />
          <path d="M19 17H8" />
          <path d="m11 14-3 3 3 3" />
        </svg>
      );
  }
}

function StoryHead({
  no,
  icon,
  label,
  kicker,
  title,
}: {
  no: string;
  icon: 'capture' | 'holds' | 'carry';
  label: string;
  kicker: string;
  title: React.ReactNode;
}) {
  return (
    <header className="home-story-head">
      <p className="home-story-tag mono" data-reveal="small">
        <span className="home-story-tag-icon">
          <StoryIcon name={icon} />
        </span>
        <span>{no}</span>
        <span>{label}</span>
      </p>
      <p className="home-kicker mono home-story-kicker" data-reveal="small" data-reveal-delay="40">
        {kicker}
      </p>
      <h2 data-reveal data-reveal-delay="80">{title}</h2>
    </header>
  );
}

/**
 * The day story: Capture, Holds and Carry as normal page sections. The sample
 * day comes from the same fixed day the app screens show, laid out once at
 * build time. No scroll listeners, no pinned stage.
 */
export default function DayStory() {
  const layout = layoutDay(FIXED_DAY);
  const capacity = capacityFromLayout(layout);
  const holds = layout.blocks.filter((block) => block.fixed);
  const carried = layout.carried;

  return (
    <>
      <section className="home-story" id="arrive" aria-labelledby="story-capture-title">
        <div className="home-inner home-story-grid">
          <div className="home-story-copy">
            <StoryHead
              no="01"
              icon="capture"
              label="Capture"
              kicker="The day, already running"
              title={
                <span id="story-capture-title">
                  Capture the mess once. <em>No forms first.</em>
                </span>
              }
            />
            <p className="home-story-body" data-reveal data-reveal-delay="140">
              It started before you opened the page. The work and the hours are already here. A
              quote, a site visit, a call you owe someone — they do not arrive sorted. Nothing here
              asks you to file them first.
            </p>
            <p className="home-story-body" data-reveal data-reveal-delay="200">
              Say or type it. Dokkit turns it into work on Today, with durations that get closer to
              true as you go.
            </p>
          </div>

          <div className="home-story-visual">
            <PhoneFrame
              src="/screenshots/task-accepted-phone.png"
              alt="Dokkit Today on a phone, with task cards in the morning list and a day rail"
              width={390}
              height={844}
              sizes="(max-width: 760px) 56vw, 240px"
              reveal
            />
            <p className="home-figure-label" data-reveal="small" data-reveal-delay="180">
              Today · tasks in the list, day rail below
            </p>
          </div>
        </div>
      </section>

      <section className="home-story home-story--flip" id="holds" aria-labelledby="story-holds-title">
        <div className="home-inner home-story-grid">
          <div className="home-story-copy">
            <StoryHead
              no="02"
              icon="holds"
              label="Holds"
              kicker="Fixed time, all day"
              title={
                <span id="story-holds-title">
                  9:00 is 9:00. <em>The rest finds room.</em>
                </span>
              }
            />
            <p className="home-story-body" data-reveal data-reveal-delay="140">
              Fixed time holds: a site visit does not move because the list is full, and 14:00 holds
              too. The measure is on the day from the start: nothing is booked halfway, and nothing
              asks you to start again. Flexible work packs into the time really left — not the time
              you wish you had — and what is left over stays visible as space.
            </p>

            <ul className="home-story-holds" aria-label="Fixed holds in the sample day">
              {holds.map((block, index) => (
                <li key={block.id} data-reveal="small" data-reveal-delay={90 + index * 60}>
                  <span className="mono">{formatClock(block.start)}</span>
                  <b>{block.title}</b>
                  <i className="mono">{formatMinutes(block.mins)} held</i>
                </li>
              ))}
            </ul>

            <dl className="home-story-facts" aria-label="Sample day capacity">
              <div data-reveal="small" data-reveal-delay="90">
                <dt>Committed</dt>
                <dd data-count={capacity.committedMinutes}>{formatMinutes(capacity.committedMinutes)}</dd>
              </div>
              <div data-reveal="small" data-reveal-delay="160">
                <dt>Workday left</dt>
                <dd data-count={capacity.workdayLeftMinutes}>{formatMinutes(capacity.workdayLeftMinutes)}</dd>
              </div>
              <div data-reveal="small" data-reveal-delay="230">
                <dt>To tomorrow</dt>
                <dd data-count={capacity.carriedMinutes}>{formatMinutes(capacity.carriedMinutes)}</dd>
              </div>
            </dl>
          </div>

          <div className="home-story-visual">
            <PhoneFrame
              src="/screenshots/day-rail-phone.png"
              alt="Dokkit Calendar day screen on a phone, with a clash notice, the week strip and the day rail"
              width={390}
              height={844}
              sizes="(max-width: 760px) 56vw, 240px"
              reveal
            />
            <p className="home-figure-label" data-reveal="small" data-reveal-delay="180">
              Calendar · day rail with fixed holds and flexible work
            </p>
          </div>
        </div>
      </section>

      <section
        className="home-story"
        id="tomorrow"
        aria-labelledby="story-carry-title"
      >
        <div className="home-inner home-story-grid">
          <div className="home-story-copy">
            <StoryHead
              no="03"
              icon="carry"
              label="Carry"
              kicker="Nothing disappears"
              title={
                <span id="story-carry-title">
                  What does not fit <em>is not lost.</em>
                </span>
              }
            />
            <p className="home-story-body" data-reveal data-reveal-delay="140">
              It carries to tomorrow with its time still on it. Carried, not deleted. No score, no
              guilt, just the truth of the day. Durations, habits, what kept moving: the next day
              arrives a little closer to true, because this one was recorded honestly.
            </p>
            <p className="home-story-body" data-reveal data-reveal-delay="200">
              In this sample day, {formatMinutes(capacity.committedMinutes)} fits into the{' '}
              {formatMinutes(DAY_MINUTES)} workday around the {holds.length} fixed holds.{' '}
              {carried.length === 1 ? 'One task' : `${carried.length} tasks`} (
              {formatMinutes(capacity.carriedMinutes)}){' '}
              {carried.length === 1 ? 'carries' : 'carry'} to tomorrow.
            </p>
          </div>

          <div className="home-story-visual">
            <div
              className="home-story-card"
              aria-label="Work carried to tomorrow in the sample day"
              data-reveal="card"
            >
              <p className="home-story-card-kicker mono">↧ To tomorrow</p>
              <p
                className="home-story-card-total"
                data-count={carried.length ? capacity.carriedMinutes : undefined}
              >
                {carried.length ? formatMinutes(capacity.carriedMinutes) : 'nothing yet'}
              </p>
              <ul>
                {carried.map((block, index) => (
                  <li key={block.id} data-reveal="small" data-reveal-delay={140 + index * 60}>
                    <span className="mono">{formatMinutes(block.mins)}</span>
                    <b>{block.title}</b>
                    <i>carried — first in tomorrow</i>
                  </li>
                ))}
              </ul>
              <p className="home-story-card-foot mono" data-reveal="small" data-reveal-delay="260">
                Tomorrow · shaped by today
              </p>
            </div>
            <p className="home-figure-label" data-reveal="small" data-reveal-delay="160">
              Sample day · carried, not deleted
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
