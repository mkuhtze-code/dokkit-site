import Link from 'next/link';
import { AppLink } from './SiteChrome';
import { LaptopFrame, PhoneFrame } from './DeviceFrames';
import HomeStoryTabs from './HomeStoryTabs';

/** The homepage top: one clean look at the real app and the three parts of its day. */
export default function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-inner home-hero-grid">
        <div className="home-hero-copy">
          <p className="home-kicker mono">A day instrument for real work</p>
          <h1 id="home-hero-title">
            Work happens. <em>Make the day make sense.</em>
          </h1>
          <p className="home-hero-lead">
            It started before you opened this page. The work and the hours are already here. A
            quote, a site visit, a call you owe someone — they do not arrive sorted. Nothing here
            asks you to file them first.
          </p>

          <div className="home-hero-actions">
            <AppLink className="btn btn-steel">Try Dokkit</AppLink>
            <Link href="/how-it-works" className="btn btn-ghost">
              See how it works
            </Link>
          </div>

          <HomeStoryTabs />
        </div>

        <div className="home-hero-visual">
          <div className="home-hero-stage">
            <LaptopFrame
              className="home-hero-laptop"
              src="/screenshots/today-desktop.png"
              alt="Dokkit Today screen on a laptop, with the capacity ring, committed time and the day's work"
              width={1440}
              height={900}
              sizes="(max-width: 760px) 90vw, (max-width: 980px) 84vw, 560px"
              priority
            />
            <PhoneFrame
              className="home-hero-phone"
              src="/screenshots/today-phone.png"
              alt="Dokkit Today screen on a phone, showing time left, the day rail and the Capture button"
              width={360}
              height={800}
              sizes="(max-width: 760px) 250px, (max-width: 980px) 220px, 168px"
              priority
            />
          </div>
          <p className="home-figure-label home-hero-caption">
            Real screens from Dokkit · today on the desk and in your hand
          </p>
        </div>
      </div>
    </section>
  );
}
