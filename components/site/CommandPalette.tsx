'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import '../../app/command.css';

type Group = 'This day' | 'Pages';

type Action = {
  id: string;
  group: Group;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
};

const SECTION_LINKS: { id: string; label: string; hint: string; keywords: string }[] = [
  { id: 'arrive', label: 'The day, already running', hint: 'Home · Capture', keywords: 'start top beginning arrive capture home' },
  { id: 'holds', label: '9:00 is 9:00', hint: 'Home · Holds', keywords: 'fixed time anchor commitment holds' },
  { id: 'tomorrow', label: 'What does not fit carries', hint: 'Home · Carry', keywords: 'carry tomorrow over overflow nothing lost' },
  { id: 'faq', label: 'Questions and answers', hint: 'Home FAQ', keywords: 'faq questions answers home' },
  { id: 'close', label: 'Know what fits', hint: 'Close', keywords: 'close try start sign up' },
];

const BASE_PAGE_LINKS: { href: string; label: string; hint: string; keywords: string }[] = [
  { href: '/features', label: 'Features', hint: 'Page', keywords: 'features product capability' },
  { href: '/how-it-works', label: 'How it works', hint: 'Page', keywords: 'how it works steps demo process' },
  { href: '/about', label: 'About', hint: 'Page', keywords: 'about story idea principles' },
  { href: '/faq', label: 'Questions and answers', hint: 'Page', keywords: 'faq questions answers support help' },
  { href: '/help', label: 'Help', hint: 'Page', keywords: 'help support tutorials faq contact' },
  { href: '/help/tutorials', label: 'Tutorials', hint: 'Page', keywords: 'tutorials walkthrough guide how to learn capture offline calendar meetings jobs' },
  { href: '/contact', label: 'Contact and feedback', hint: 'Page', keywords: 'contact feedback bug report idea support message email' },
];

const PRICING_PAGE_LINK = {
  href: '/pricing',
  label: 'Pricing',
  hint: 'Page',
  keywords: 'pricing price plan trial monthly yearly cost',
};

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

/** After a route change, wait briefly for the destination section to exist. */
function scrollWhenReady(id: string, frame = 0) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    return;
  }
  if (frame < 90) {
    window.requestAnimationFrame(() => scrollWhenReady(id, frame + 1));
  }
}

/** A small, keyboard-first launcher for the whole site. */
export default function CommandPalette({ pricingLive = false }: { pricingLive?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActive(0);
  }, []);

  const goThen = useCallback(
    (run: () => void) => {
      close();
      // Let the dialog unmount and the body unlock before the page moves.
      window.setTimeout(run, 70);
    },
    [close]
  );

  const actions = useMemo<Action[]>(() => {
    const sections: Action[] = SECTION_LINKS.map((link) => ({
      id: `section-${link.id}`,
      group: 'This day',
      label: link.label,
      hint: link.hint,
      keywords: link.keywords,
      run: () =>
        goThen(() => {
          if (document.getElementById(link.id)) {
            scrollToSection(link.id);
            return;
          }
          router.push(`/#${link.id}`);
          window.requestAnimationFrame(() => scrollWhenReady(link.id));
        }),
    }));

    const pages: Action[] = (pricingLive ? [...BASE_PAGE_LINKS, PRICING_PAGE_LINK] : BASE_PAGE_LINKS).map((link) => ({
      id: `page-${link.href}`,
      group: 'Pages',
      label: link.label,
      hint: link.hint,
      keywords: link.keywords,
      run: () => goThen(() => router.push(link.href)),
    }));

    return [...sections, ...pages];
  }, [goThen, pricingLive, router]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return actions;
    return actions.filter((action) =>
      `${action.label} ${action.keywords} ${action.group} ${action.hint}`.toLowerCase().includes(term)
    );
  }, [actions, query]);

  // The list can shrink after a query or a state change, so the active row is
  // clamped where it is used instead of being written back into state.
  const activeIndex = results.length ? Math.min(active, results.length - 1) : 0;

  // Open on the keyboard, from anywhere on the site.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.closest('input, textarea, select, [contenteditable="true"]') !== null);

      const isPaletteKey =
        (event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey);

      if (isPaletteKey || (event.key === '/' && !typing)) {
        event.preventDefault();
        setOpen(true);
        return;
      }

      if (event.key === 'Escape' && open) {
        event.preventDefault();
        close();
      }
    };

    const onRequest = () => {
      setOpen(true);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('dokkit:command-open', onRequest);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('dokkit:command-open', onRequest);
    };
  }, [close, open]);

  // Lock the page and take focus while the dialog is up.
  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Keep the active row in view.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const row = panel.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    row?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const run = useCallback((action: Action | undefined) => {
    if (!action) return;
    action.run();
  }, []);

  // Tab must not walk out of the dialog into the page behind it.
  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const panel = panelRef.current;
    if (!panel) return;
    const stops = Array.from(
      panel.querySelectorAll<HTMLElement>('input, button, a[href], [tabindex]:not([tabindex="-1"])')
    ).filter((element) => !element.hasAttribute('disabled'));
    if (!stops.length) return;

    const first = stops[0];
    const last = stops[stops.length - 1];
    const current = document.activeElement;

    if (event.shiftKey && (current === first || !panel.contains(current))) {
      event.preventDefault();
      last.focus();
      return;
    }
    if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onFieldKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) {
      if (event.key === 'Escape') close();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((current) => (current + 1) % results.length);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((current) => (current - 1 + results.length) % results.length);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      run(results[activeIndex]);
    }
  };

  if (!open) return null;

  const groups: Group[] = ['This day', 'Pages'];
  let index = -1;
  const activeId = results[activeIndex] ? `cmdk-option-${results[activeIndex].id}` : undefined;

  return (
    <div
      className="cmdk-root"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={panelRef}
        className="cmdk-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cmdk-title"
        onKeyDown={onPanelKeyDown}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 className="cmdk-sr-only" id="cmdk-title">Search Dokkit</h2>

        <div className="cmdk-field">
          <svg className="cmdk-search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            ref={inputRef}
            className="cmdk-input"
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onFieldKeyDown}
            placeholder="Search Dokkit"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label="Search Dokkit"
          />
          <kbd className="cmdk-key">esc</kbd>
        </div>

        <div className="cmdk-list" id="cmdk-list" role="listbox" aria-label="Search results">
          {results.length === 0 && (
            <p className="cmdk-empty">Nothing matches “{query.trim()}”. Try a page or a chapter.</p>
          )}

          {groups.map((group) => {
            const rows = results.filter((action) => action.group === group);
            if (!rows.length) return null;
            return (
              <div className="cmdk-group" key={group}>
                <p className="cmdk-group-title">{group}</p>
                {rows.map((action) => {
                  index += 1;
                  const position = index;
                  return (
                    <button
                      key={action.id}
                      id={`cmdk-option-${action.id}`}
                      data-index={position}
                      type="button"
                      role="option"
                      aria-selected={position === activeIndex}
                      className={`cmdk-row${position === activeIndex ? ' is-active' : ''}`}
                      onMouseMove={() => setActive(position)}
                      onClick={() => run(action)}
                    >
                      <span className="cmdk-row-label">{action.label}</span>
                      <span className="cmdk-row-hint">{action.hint}</span>
                      <span className="cmdk-row-go" aria-hidden="true">↵</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <p className="cmdk-foot">
          <span><kbd className="cmdk-key">↑</kbd><kbd className="cmdk-key">↓</kbd> move</span>
          <span><kbd className="cmdk-key">↵</kbd> open</span>
          <span><kbd className="cmdk-key">esc</kbd> close</span>
        </p>
      </div>
    </div>
  );
}

/** The bar's search control: the app's Quick Switcher label and key hint. */
export function CommandTrigger() {
  return (
    <button
      type="button"
      className="site-search-trigger"
      onClick={() => window.dispatchEvent(new Event('dokkit:command-open'))}
      aria-label="Search Dokkit"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" strokeLinecap="round" />
      </svg>
      <span className="site-search-label">Jump to…</span>
      <kbd className="site-search-key">Ctrl / ⌘ K</kbd>
    </button>
  );
}
