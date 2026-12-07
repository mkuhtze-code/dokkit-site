'use client';

import { AppLink } from './SiteChrome';
import DokkitMark from './DokkitMark';
import Magnetic from './Magnetic';
import { WINDOW_MINUTES, formatMinutes, useDay } from './DayContext';

export default function DayClose() {
  const { items, plan, isSample } = useDay();
  const personal = !isSample && items.length > 0;
  const spare = Math.max(0, WINDOW_MINUTES - plan.used);

  return (
    <section className="day-close">
      <div className="day-close-inner">
        <DokkitMark decorative className="final-cta-mark" />
        {personal ? (
          <>
            <h2>Tomorrow, start with this.</h2>
            <p>
              You put {items.length} {items.length === 1 ? 'thing' : 'things'} into today.{' '}
              {plan.placed.length} fit the day
              {plan.carrying.length
                ? `, and ${plan.carrying.length} can wait — nothing lost, nothing forced.`
                : ', with nothing left over.'}
            </p>
            <p className="day-close-note mono">
              {formatMinutes(plan.used)} held · {formatMinutes(spare)} spare
            </p>
          </>
        ) : (
          <>
            <h2>
              You don&apos;t need to do more.
              <br />
              You need to know what fits.
            </h2>
            <p>
              Put the load down. See what fits. Let the tool learn you—not the other way
              around.
            </p>
          </>
        )}
        <Magnetic>
          <AppLink>Try Dokkit</AppLink>
        </Magnetic>
      </div>
    </section>
  );
}
