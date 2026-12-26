'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DokkitMark from './DokkitMark';
import { CommandTrigger } from './CommandPalette';
import { AppLink } from './SiteChrome';
import { AndroidDownloadLink, AndroidInstallNote } from './AndroidDownload';

type BarIconName = 'today' | 'how' | 'features' | 'about' | 'faq' | 'help' | 'pricing';

const BASE_LINKS: { href: string; label: string; icon: BarIconName }[] = [
  { href: '/', label: 'Today', icon: 'today' },
  { href: '/how-it-works', label: 'How it works', icon: 'how' },
  { href: '/features', label: 'Features', icon: 'features' },
  { href: '/about', label: 'About', icon: 'about' },
  { href: '/faq', label: 'FAQ', icon: 'faq' },
  { href: '/help', label: 'Help', icon: 'help' },
];

const PRICING_LINK: { href: string; label: string; icon: BarIconName } = {
  href: '/pricing',
  label: 'Pricing',
  icon: 'pricing',
};

const PAGE_LABELS: Record<string, string> = {
  '/': 'Today',
  '/how-it-works': 'How it works',
  '/features': 'Features',
  '/about': 'About',
  '/faq': 'FAQ',
  '/help': 'Help',
  '/contact': 'Contact',
  '/pricing': 'Pricing',
  '/privacy': 'Privacy',
  '/terms': 'Terms',
};

function BarIcon({ name }: { name: BarIconName }) {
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
    case 'today':
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
        </svg>
      );
    case 'how':
      return (
        <svg {...common}>
          <path d="M19 8v5h-5" />
          <path d="M18.4 13a7 7 0 1 1-1.7-5.4L19 9.5" />
        </svg>
      );
    case 'features':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
        </svg>
      );
    case 'about':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <path d="M16 5.8a2.7 2.7 0 0 1 0 5.2M17.5 14.2c1.7.7 3 2.4 3 4.3" />
        </svg>
      );
    case 'faq':
      return (
        <svg {...common}>
          <path d="M4 5.5h16v10H9l-5 3v-13z" />
          <path d="M8 9.5h8M8 13h5" strokeWidth="1.5" />
        </svg>
      );
    case 'help':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9.6 9.4a2.5 2.5 0 1 1 3.7 2.2c-.8.5-1.3 1-1.3 2" />
          <path d="M12 16.6h.01" />
        </svg>
      );
    case 'pricing':
      return (
        <svg {...common}>
          <path d="M4 4h7l9 9-7 7-9-9V4Z" />
          <circle cx="8.2" cy="8.2" r="1.3" />
        </svg>
      );
  }
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <path d="m6 6 12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

/** One shared bar for every page, built from the Dokkit app's active-tab language. */
export default function DayBar({ pricingLive = false }: { pricingLive?: boolean }) {
  const pathname = usePathname() ?? '/';
  const LINKS = pricingLive ? [...BASE_LINKS, PRICING_LINK] : BASE_LINKS;
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const activeLink = LINKS.find((link) => isActive(link.href));
  const contextLabel = activeLink?.label ?? PAGE_LABELS[pathname] ?? 'Dokkit';

  useEffect(() => {
    const closeForRoute = () => setOpen(false);
    window.addEventListener('popstate', closeForRoute);
    return () => {
      window.removeEventListener('popstate', closeForRoute);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFirst = window.requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;
      const stops = [
        toggleRef.current,
        ...Array.from(
          panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
        ),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (!stops.length) return;
      const first = stops[0];
      const last = stops[stops.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1100) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusFirst);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const closeMenu = (returnFocus = false) => {
    setOpen(false);
    if (returnFocus) window.requestAnimationFrame(() => toggleRef.current?.focus());
  };

  return (
    <header className="site-bar" data-menu-open={open ? 'true' : 'false'}>
      <div className="site-bar-inner">
        <Link href="/" className="site-brand" aria-label="Dokkit home">
          <DokkitMark decorative />
          <span className="site-brand-copy">
            <span className="site-brand-name">Dokkit</span>
            <span className="site-brand-context">
              <i aria-hidden="true" />
              {contextLabel}
            </span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                href={link.href}
                key={link.href}
                className={`site-nav-link${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <BarIcon name={link.icon} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="site-bar-actions">
          <CommandTrigger />
          <AppLink className="site-signin">Sign in</AppLink>
          <AndroidDownloadLink className="btn android-download android-download--bar" shortLabel="Android" />
          <AppLink className="btn btn-steel site-try">Try Dokkit</AppLink>
          <button
            ref={toggleRef}
            type="button"
            className="site-menu-toggle"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="site-menu-panel"
            onClick={() => (open ? closeMenu(true) : setOpen(true))}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="site-menu-layer">
          <button
            type="button"
            className="site-menu-scrim"
            tabIndex={-1}
            aria-label="Close navigation"
            onClick={() => closeMenu(true)}
          />
          <div ref={panelRef} id="site-menu-panel" className="site-menu-panel">
            <nav className="site-menu-grid" aria-label="Site navigation">
              {LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    href={link.href}
                    key={link.href}
                    className={[
                      'site-menu-tab',
                      link.href === '/' ? 'site-menu-tab--today' : '',
                      active ? 'is-active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => closeMenu()}
                  >
                    <BarIcon name={link.icon} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
            <AppLink className="site-menu-signin" onClick={() => closeMenu()}>
              Sign in
            </AppLink>
            <AndroidDownloadLink className="btn android-download site-menu-android" />
            <AndroidInstallNote className="site-menu-android-note" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
