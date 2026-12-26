import Link from 'next/link';
import { AppLink } from './SiteChrome';
import { LaptopFrame, PhoneFrame } from './DeviceFrames';
import HomeStoryTabs from './HomeStoryTabs';
import CapacityRing from './CapacityRing';
import { SCREEN_DAY_CAPACITY } from './day-capacity';
import { formatMinutes } from './day-sample';

/** The homepage top: one clean look at the real app and the three parts of its day. */
export default function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title" data-scene="hero">
      <div className="home-inner home-hero-grid">
        <div className="home-hero-copy">
          <p className="home-kicker mono">The day for small trade firms</p>
          <h1 id="home-hero-title">
            Work happens. <em>Make the day make sense.</em>
          </h1>
          <p className="home-hero-lead">
            For roofers, builders, electricians, plumbers and other small firms. Quotes, jobs,
            meetings, callbacks, follow-ups and reminders do not arrive sorted. Capture them in
            seconds from your phone, then let Dokkit spread them across the day without dropping
            the ball.
          </p>

          <div className="home-hero-actions">
            <AppLink className="btn btn-steel">Try Dokkit</AppLink>
            <Link href="/how-it-works" className="btn btn-ghost">
              See how it works
            </Link>
          </div>

          <HomeStoryTabs />
        </div>

        <div className="home-hero-visual" data-pointer>
          <div className="home-hero-stage">
            <span className="home-hero-aura" aria-hidden="true" />
            <svg className="home-hero-orbits" viewBox="0 0 640 560" aria-hidden="true" focusable="false">
              <ellipse className="home-hero-orbit home-hero-orbit--one" cx="330" cy="285" rx="296" ry="228" pathLength={1} />
              <ellipse className="home-hero-orbit home-hero-orbit--two" cx="330" cy="285" rx="236" ry="176" pathLength={1} />
              <circle className="home-hero-orbit-dot" cx="330" cy="57" r="3.5" />
              <circle className="home-hero-orbit-dot home-hero-orbit-dot--late" cx="104" cy="330" r="2.5" />
            </svg>

            <div className="home-hero-desk px-layer" style={{ '--speed': '44px' } as React.CSSProperties}>
              <div className="home-hero-tilt" data-tilt>
                <LaptopFrame
                  className="home-hero-laptop"
                  src="/screenshots/today-desktop.png"
                  alt="Dokkit Today screen on a laptop, with the capacity ring, committed time and the day's work"
                  width={1440}
                  height={900}
                  sizes="(max-width: 760px) 90vw, (max-width: 980px) 84vw, 560px"
                  priority
                />
              </div>
            </div>

            <div className="home-hero-chip home-hero-chip--ring px-layer" style={{ '--speed': '-30px' } as React.CSSProperties}>
              <CapacityRing
                progress={SCREEN_DAY_CAPACITY.progress}
                state={SCREEN_DAY_CAPACITY.state}
                label={SCREEN_DAY_CAPACITY.ringLabel}
                revealOnView
              />
              <span className="home-hero-chip-copy">
                <b>Committed</b>
                <span className="mono">
                  {formatMinutes(SCREEN_DAY_CAPACITY.committedMinutes)} ·{' '}
                  {formatMinutes(SCREEN_DAY_CAPACITY.workdayLeftMinutes)} left
                </span>
              </span>
            </div>

            <div className="home-hero-chip home-hero-chip--capture px-layer" style={{ '--speed': '-54px' } as React.CSSProperties}>
              <span className="home-hero-chip-dot" aria-hidden="true" />
              <span className="home-hero-chip-line" aria-hidden="true">
                <span>Call Michael</span>
                <i className="mono">30m</i>
              </span>
            </div>

            <div className="home-hero-phone px-layer" style={{ '--speed': '76px' } as React.CSSProperties}>
              <div className="home-hero-phone-tilt" data-tilt>
                <PhoneFrame
                  className="home-hero-phone-frame"
                  src="/screenshots/today-phone.png"
                  alt="Dokkit Today screen on a phone, showing time left, the day rail and the Capture button"
                  width={360}
                  height={800}
                  sizes="(max-width: 760px) 250px, (max-width: 980px) 220px, 168px"
                  priority
                />
              </div>
            </div>
          </div>
          <p className="home-figure-label home-hero-caption">
            Real screens from Dokkit · today on the desk and in your hand
          </p>
        </div>
      </div>
    </section>
  );
}
