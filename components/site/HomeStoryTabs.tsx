'use client';

import { useEffect, useState, type CSSProperties } from 'react';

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

/**
 * The three day-story links. The links jump to their sections as plain
 * anchors. When the browser can observe sections, one steel underline slides
 * to whichever section is in the middle of the screen.
 */
export default function HomeStoryTabs() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = TABS.map((tab) => document.getElementById(tab.id)).filter(
      (node): node is HTMLElement => Boolean(node)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = TABS.findIndex((tab) => tab.id === entry.target.id);
          if (index >= 0) setActive(index);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="home-hero-tabs"
      aria-label="The day story"
      style={{ '--active': active } as CSSProperties}
    >
      {TABS.map((tab, index) => (
        <a
          key={tab.id}
          href={`#${tab.id}`}
          className="home-hero-tab"
          onClick={() => setActive(index)}
        >
          <span className="home-hero-tab-icon">
            <TabIcon name={tab.name} />
          </span>
          <span className="home-hero-tab-copy">
            <span className="home-hero-tab-no mono">{tab.no}</span>
            <span className="home-hero-tab-label">{tab.label}</span>
          </span>
        </a>
      ))}
      <span className="home-hero-tab-mark" aria-hidden="true" />
    </nav>
  );
}
