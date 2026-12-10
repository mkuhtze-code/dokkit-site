'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type PeriodId = 'morning' | 'midday' | 'afternoon' | 'evening';

export type DayItem = {
  id: string;
  title: string;
  mins: number;
  period: PeriodId;
  fixed?: boolean;
  fixedLabel?: string;
};

/**
 * One whole day, fixed. The page shows this day; the visitor does not add to
 * it or move it. Four commitments hold their clock time, and the flexible work
 * packs around them. What the hours cannot hold carries to tomorrow.
 */
export const FIXED_DAY: DayItem[] = [
  {
    id: 'day-visit',
    title: 'Site visit',
    mins: 60,
    period: 'morning',
    fixed: true,
    fixedLabel: '9:00am',
  },
  { id: 'day-quote', title: 'Finish the Harbour St quote', mins: 60, period: 'morning' },
  {
    id: 'day-call',
    title: 'Client call',
    mins: 30,
    period: 'midday',
    fixed: true,
    fixedLabel: '11:30am',
  },
  {
    id: 'day-lunch',
    title: 'Lunch',
    mins: 30,
    period: 'midday',
    fixed: true,
    fixedLabel: '12:30pm',
  },
  { id: 'day-price', title: 'Price the Henderson job', mins: 90, period: 'morning' },
  {
    id: 'day-measure',
    title: 'Henderson measure',
    mins: 90,
    period: 'afternoon',
    fixed: true,
    fixedLabel: '2:00pm',
  },
  { id: 'day-materials', title: 'Order the materials', mins: 45, period: 'afternoon' },
  { id: 'day-michael', title: 'Call Michael', mins: 30, period: 'midday' },
  { id: 'day-invoice', title: 'Invoice run', mins: 30, period: 'afternoon' },
  { id: 'day-report', title: 'Write up the site report', mins: 60, period: 'afternoon' },
  { id: 'day-crew', title: 'Prep tomorrow’s crew list', mins: 45, period: 'evening' },
];

export function formatMinutes(total: number) {
  const mins = Math.max(0, Math.round(total));
  const hours = Math.floor(mins / 60);
  const rest = mins % 60;
  if (!hours) return `${rest}m`;
  if (!rest) return `${hours}h`;
  return `${hours}h ${rest}m`;
}

export function formatClock(total: number) {
  const mins = Math.max(0, Math.round(total));
  const hours = Math.floor(mins / 60);
  const rest = mins % 60;
  return `${String(hours).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

type DayContextValue = { items: DayItem[] };

const DayContext = createContext<DayContextValue | null>(null);

const VALUE: DayContextValue = { items: FIXED_DAY };

export default function DayProvider({ children }: { children: ReactNode }) {
  return <DayContext.Provider value={VALUE}>{children}</DayContext.Provider>;
}

export function useDay() {
  const context = useContext(DayContext);
  if (!context) throw new Error('useDay must be used inside DayProvider');
  return context;
}
