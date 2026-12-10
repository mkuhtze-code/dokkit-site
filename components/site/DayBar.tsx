'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import DokkitMark from './DokkitMark';
import { CommandTrigger } from './CommandPalette';
import { AppLink } from './SiteChrome';

const links = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/features', label: 'Features' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
];

/** The one bar that floats over the day. */
export default function DayBar() {
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      );
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="day-bar">
      <Link href="/" className="day-brand" aria-label="Dokkit home">
        <DokkitMark decorative />
        <span>Dokkit</span>
      </Link>

      <nav className="day-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="day-bar-actions">
        <CommandTrigger />
        <span className="day-bar-clock mono" aria-label={`Local time ${clock ?? ''}`}>
          {clock ?? '--:--'}
        </span>
        <AppLink className="day-bar-ghost">Sign in</AppLink>
        <AppLink className="day-bar-cta">Try Dokkit</AppLink>
      </div>

      <details className="day-menu">
        <summary aria-label="Open navigation">Menu</summary>
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <AppLink className="day-bar-cta">Try Dokkit</AppLink>
        </nav>
      </details>
    </header>
  );
}
