import Link from 'next/link';
import { AppLink } from './SiteChrome';
import { LaptopFrame, PhoneFrame } from './DeviceFrames';

function TabIcon({ name }: { name: 'capture' | 'holds' | 'carry' }) {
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

const TABS = [
  { id: 'arrive', name: 'capture' as const, no: '01', label: 'Capture' },
  { id: 'holds', name: 'holds' as const, no: '02', label: 'Holds' },
  { id: 'tomorrow', name: 'carry' as const, no: '03', label: 'Carry' },
];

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

          <nav className="home-hero-tabs" aria-label="The day story">
            {TABS.map((tab) => (
              <a key={tab.id} href={`#${tab.id}`} className="home-hero-tab">
                <span className="home-hero-tab-icon">
                  <TabIcon name={tab.name} />
                </span>
                <span className="home-hero-tab-copy">
                  <span className="home-hero-tab-no mono">{tab.no}</span>
                  <span className="home-hero-tab-label">{tab.label}</span>
                </span>
              </a>
            ))}
          </nav>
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
