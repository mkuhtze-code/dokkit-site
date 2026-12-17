import { FIXED_DAY, formatMinutes } from './day-sample';
import { DAY_MINUTES, layoutDay, type DayLayout } from './day-plan';

export type DayCapacity = {
  committedMinutes: number;
  workdayLeftMinutes: number;
  carriedMinutes: number;
  overMinutes: number;
  progress: number;
  state: 'available' | 'over';
  ringLabel: string;
  read: string;
};

/** One capacity reading derived from the laid-out day. No invented percentage. */
export function capacityFromLayout(layout: DayLayout): DayCapacity {
  const committedMinutes = layout.used;
  const workdayLeftMinutes = Math.max(0, DAY_MINUTES - committedMinutes);
  const overMinutes = Math.max(0, committedMinutes - DAY_MINUTES);
  const carriedMinutes = layout.carried.reduce((total, block) => total + block.mins, 0);
  const state = overMinutes > 0 ? 'over' : 'available';
  const progress = Math.max(0, Math.min(committedMinutes / DAY_MINUTES, 1));
  const ringLabel = overMinutes > 0
    ? `${formatMinutes(overMinutes)} short`
    : workdayLeftMinutes > 0
      ? `${formatMinutes(workdayLeftMinutes)} left`
      : 'Day full';
  const read = overMinutes > 0
    ? 'Remaining work no longer fits today.'
    : committedMinutes <= 0
      ? 'The workday is open.'
      : workdayLeftMinutes > 30
        ? 'You have room for another task.'
        : workdayLeftMinutes > 0
          ? 'Your day is on track.'
          : 'The workday is full.';

  return {
    committedMinutes,
    workdayLeftMinutes,
    carriedMinutes,
    overMinutes,
    progress,
    state,
    ringLabel,
    read,
  };
}

export const SAMPLE_DAY_CAPACITY = capacityFromLayout(layoutDay(FIXED_DAY));
