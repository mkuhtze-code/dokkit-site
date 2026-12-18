import type { CSSProperties } from 'react';
import { DAY_MINUTES, DAY_START, type DayBlock } from './day-plan';

const HOURS = Array.from({ length: 10 }, (_, index) => DAY_START / 60 + index);

type DayRailProps = {
  blocks: DayBlock[];
  compact?: boolean;
  reveal?: boolean;
  className?: string;
  ariaHidden?: boolean;
};

/**
 * A vector day rail built from the same fixed sample day the app screens
 * show. Fixed holds lock to their clock time; flexible work packs around
 * them. Blocks and the scan line animate in CSS from the scene progress.
 */
export default function DayRail({ blocks, compact = false, reveal = false, className = '', ariaHidden = true }: DayRailProps) {
  const pct = (mins: number) => `${Math.max(0, Math.min(100, ((mins - DAY_START) / DAY_MINUTES) * 100))}%`;

  return (
    <div
      className={['day-rail', compact ? 'day-rail--compact' : '', className].filter(Boolean).join(' ')}
      {...(reveal ? { 'data-reveal': 'draw' } : {})}
      aria-hidden={ariaHidden || undefined}
    >
      {!compact ? (
        <div className="day-rail__hours" aria-hidden="true">
          {HOURS.map((hour) => (
            <span key={hour} className="mono" style={{ top: pct(hour * 60) }}>
              {String(hour).padStart(2, '0')}:00
            </span>
          ))}
        </div>
      ) : null}
      <div className="day-rail__track">
        {HOURS.map((hour) => (
          <span key={hour} className="day-rail__line" style={{ top: pct(hour * 60) }} aria-hidden="true" />
        ))}
        <span className="day-rail__scan" aria-hidden="true" />
        {blocks.map((block, index) => (
          <span
            key={block.id}
            className={`day-rail__block ${block.fixed ? 'is-fixed' : 'is-flex'}`}
            style={
              {
                top: pct(block.start),
                height: `${Math.max((block.mins / DAY_MINUTES) * 100, compact ? 9 : 6)}%`,
                '--i': index,
              } as CSSProperties
            }
          >
            <b>{block.title}</b>
            <i className="mono">{block.fixed && block.label ? block.label : `${block.mins}m`}</i>
          </span>
        ))}
      </div>
    </div>
  );
}
