'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import DokkitMark from './DokkitMark';
import { CommandTrigger } from './CommandPalette';
import { AppLink } from './SiteChrome';

const links = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/features', label: 'Features' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
];

const HOURS = Array.from({ length: 25 }, (_, hour) => hour);
const pad = (value: number) => String(value).padStart(2, '0');

function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map((link, index) => (
        <Link
          href={link.href}
          key={link.href}
          aria-current={pathname === link.href ? 'page' : undefined}
        >
          <span className="masthead-nav-index mono" aria-hidden="true">
            {pad(index + 1)}
          </span>
          {link.label}
        </Link>
      ))}
    </>
  );
}

function Menu() {
  return (
    <details className="site-menu">
      <summary aria-label="Open navigation">Menu</summary>
      <nav aria-label="Mobile navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
        <AppLink>Try Dokkit</AppLink>
      </nav>
    </details>
  );
}

function Bar({ now, arrivalActive = false }: Readonly<{ now: Date | null; arrivalActive?: boolean }>) {
  const pathname = usePathname();
  const clock = now ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : '--:--';

  return (
    <div className="masthead-bar">
      <Link href="/" className="masthead-brand" aria-label="Dokkit home">
        <DokkitMark decorative />
        <span>Dokkit</span>
      </Link>
      <nav className="site-nav-links masthead-nav" aria-label="Primary navigation">
        <NavLinks />
      </nav>
      <div className="masthead-actions">
        {arrivalActive ? <button className="masthead-skip" type="button" onClick={() => window.dispatchEvent(new Event('dokkit:arrival-skip'))}>Enter site <span aria-hidden="true">↗</span></button> : null}
        {pathname === '/' ? <CommandTrigger /> : null}
        <span className="masthead-now mono">{clock}</span>
        <AppLink className="btn btn-ghost masthead-signin">Sign in</AppLink>
        <AppLink className="btn btn-steel masthead-cta">Try Dokkit</AppLink>
      </div>
      <Menu />
    </div>
  );
}

/**
 * The opening of every page: a full-width cover on the landing page carrying
 * the live clock and the whole day across the bottom edge, then a slim bar
 * that docks once the cover has handed you to the page.
 */
export default function SiteMasthead() {
  const pathname = usePathname();
  const cover = pathname === '/';
  const mastheadRef = useRef<HTMLElement>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [docked, setDocked] = useState(false);
  const [arrivalActive, setArrivalActive] = useState(false);
  const [threshold, setThreshold] = useState(90);

  useEffect(() => {
    const onArrivalActive = () => setArrivalActive(true);
    const onArrivalEnded = () => setArrivalActive(false);
    window.addEventListener('dokkit:arrival-active', onArrivalActive);
    window.addEventListener('dokkit:arrival-ended', onArrivalEnded);
    return () => {
      window.removeEventListener('dokkit:arrival-active', onArrivalActive);
      window.removeEventListener('dokkit:arrival-ended', onArrivalEnded);
    };
  }, []);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const element = mastheadRef.current;
    if (!element) return;

    const measure = () => setThreshold(element.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [cover]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = window.scrollY > Math.max(64, threshold - 6);
      setDocked(next);
      // The cover owns the top of the page; hold the day instrument's readout
      // until the page has moved on, so it never peeks out below the cover.
      document.querySelector<HTMLElement>('.day-hud')?.classList.toggle('is-held', !next);
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.querySelector<HTMLElement>('.day-hud')?.classList.remove('is-held');
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [threshold]);

  // The homepage carries its own bar: the day is the page.
  if (pathname === '/') return null;

  const hours = now ? pad(now.getHours()) : '--';
  const minutes = now ? pad(now.getMinutes()) : '--';
  const seconds = now ? pad(now.getSeconds()) : '--';
  const dateLine = now
    ? now.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' })
    : 'Today';
  const dayOfYear = now
    ? Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000)
    : null;
  const dayRatio = now
    ? (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400
    : 0;

  return (
    <>
      <header ref={mastheadRef} className={`site-masthead${cover ? ' is-cover' : ''}`}>
        <Bar now={now} arrivalActive={arrivalActive} />
        {cover ? (
          <div className="masthead-launch">
            <div className="masthead-launch-inner">
              <div className="masthead-lede">
                <p className="masthead-kicker mono">Know what fits</p>
                <p className="masthead-statement">The day is already running.</p>
              </div>
              <div className="masthead-face">
                <p className="masthead-clock" aria-hidden="true">
                  <span className="masthead-clock-h mono">{hours}</span>
                  <span className="masthead-clock-sep mono">:</span>
                  <span className="masthead-clock-m mono">{minutes}</span>
                  <span className="masthead-clock-s mono">{seconds}</span>
                </p>
                <p className="masthead-date mono">
                  {dateLine}
                  {dayOfYear ? <span> · Day {dayOfYear}</span> : null}
                </p>
              </div>
            </div>
            <div
              className="masthead-day"
              style={{ '--day-ratio': dayRatio } as CSSProperties}
              aria-hidden="true"
            >
              {HOURS.map((hour) => {
                const left = (hour / 24) * 100;
                const major = hour % 6 === 0;
                return (
                  <Fragment key={hour}>
                    <span
                      className={`masthead-day-tick${major ? ' is-major' : ''}`}
                      style={{ left: hour === 24 ? 'calc(100% - 1px)' : `${left}%` }}
                    />
                    {major ? (
                      <span
                        className={`masthead-day-label mono${hour === 0 ? ' is-first' : ''}${
                          hour === 24 ? ' is-last' : ''
                        }`}
                        style={{ left: `${left}%` }}
                      >
                        {pad(hour)}
                      </span>
                    ) : null}
                  </Fragment>
                );
              })}
              <span className="masthead-day-now" />
            </div>
          </div>
        ) : null}
      </header>
      <div className={`masthead-dock${docked ? ' is-docked' : ''}`}>
        <Bar now={now} arrivalActive={arrivalActive} />
      </div>
    </>
  );
}
