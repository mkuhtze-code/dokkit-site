'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDay } from './DayContext';
import '../../app/command.css';

type Group = 'Go to' | 'Try the day';

type Action = {
  id: string;
  group: Group;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
};

const SECTION_LINKS: { id: string; label: string; hint: string; keywords: string }[] = [
  { id: 'arrive', label: 'The day, already running', hint: 'Chapter 01', keywords: 'start top beginning open hero home' },
  { id: 'lands', label: 'Work arrives', hint: 'Chapter 02', keywords: 'arrive capture everything lands inbox' },
  { id: 'holds', label: '9:00 is 9:00', hint: 'Chapter 03', keywords: 'fixed time anchor commitment holds' },
  { id: 'fits', label: 'The rest finds room', hint: 'Chapter 04', keywords: 'fit capacity room gaps plan' },
  { id: 'changes', label: 'The day changes', hint: 'Chapter 05', keywords: 'change drag move phone call reshuffle' },
  { id: 'carry', label: 'What does not fit carries', hint: 'Chapter 06', keywords: 'carry tomorrow over overflow nothing lost' },
  { id: 'tomorrow', label: 'Tomorrow starts with today', hint: 'Chapter 07', keywords: 'tomorrow learn pattern duration' },
  { id: 'close', label: 'Know what fits', hint: 'Close', keywords: 'close price try start sign up faq questions' },
];

const PAGE_LINKS: { href: string; label: string; hint: string; keywords: string }[] = [
  { href: '/features', label: 'Features', hint: 'Page', keywords: 'features product capability' },
  { href: '/how-it-works', label: 'How it works', hint: 'Page', keywords: 'how it works steps demo process' },
  { href: '/about', label: 'About', hint: 'Page', keywords: 'about story idea principles' },
  { href: '/faq', label: 'Questions and answers', hint: 'Page', keywords: 'faq questions answers support help' },
];

const PHRASES = [
  { text: 'Site visit at 9', keywords: 'site visit nine fixed anchor' },
  { text: 'Finish the quote', keywords: 'quote proposal finish work' },
  { text: 'Call Michael', keywords: 'call michael meeting phone' },
  { text: 'Invoice run', keywords: 'invoice admin paperwork money' },
];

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

/** A small, keyboard-first launcher for the whole site. */
export default function CommandPalette() {
  const router = useRouter();
  const { addText } = useDay();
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
    (where: 'section' | 'page', target: string | (() => void)) => {
      close();
      // Let the dialog unmount and the body unlock before the page moves.
      window.setTimeout(() => {
        if (where === 'section') {
          scrollToSection(target as string);
          return;
        }
        if (typeof target === 'function') target();
      }, 70);
    },
    [close]
  );

  const actions = useMemo<Action[]>(() => {
    const sections: Action[] = SECTION_LINKS.map((link) => ({
      id: `section-${link.id}`,
      group: 'Go to',
      label: link.label,
      hint: link.hint,
      keywords: link.keywords,
      run: () => goThen('section', link.id),
    }));

    const pages: Action[] = PAGE_LINKS.map((link) => ({
      id: `page-${link.href}`,
      group: 'Go to',
      label: link.label,
      hint: link.hint,
      keywords: link.keywords,
      run: () => goThen('page', () => router.push(link.href)),
    }));

    const phrases: Action[] = PHRASES.map((phrase) => ({
      id: `phrase-${phrase.text}`,
      group: 'Try the day',
      label: phrase.text,
      hint: 'Add to the day',
      keywords: phrase.keywords,
      run: () => {
        addText(phrase.text);
        goThen('section', 'changes');
      },
    }));

    return [...sections, ...pages, ...phrases];
  }, [addText, goThen, router]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return actions;
    return actions.filter((action) =>
      `${action.label} ${action.keywords} ${action.group}`.toLowerCase().includes(term)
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
        if (document.body.classList.contains('day-film')) return;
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
      if (document.body.classList.contains('day-film')) return;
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

  const run = useCallback(
    (action: Action | undefined) => {
      if (!action) return;
      action.run();
    },
    []
  );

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

  const groups: Group[] = ['Go to', 'Try the day'];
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
        <h2 className="cmdk-sr-only" id="cmdk-title">Command palette</h2>

        <div className="cmdk-field">
          <span className="cmdk-caret" aria-hidden="true">›</span>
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
            placeholder="Go anywhere, or start a day…"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label="Search the site"
          />
          <kbd className="cmdk-key">esc</kbd>
        </div>

        <div className="cmdk-list" id="cmdk-list" role="listbox" aria-label="Commands">
          {results.length === 0 && (
            <p className="cmdk-empty">Nothing matches “{query.trim()}”. Try a page or a task.</p>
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

/** Small masthead affordance: opens the palette without a keyboard. */
export function CommandTrigger() {
  return (
    <button
      type="button"
      className="cmdk-trigger"
      onClick={() => window.dispatchEvent(new Event('dokkit:command-open'))}
    >
      Search <kbd>⌘K</kbd>
    </button>
  );
}
