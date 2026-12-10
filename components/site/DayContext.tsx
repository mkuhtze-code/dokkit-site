'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type PeriodId = 'morning' | 'midday' | 'afternoon' | 'evening';

export type DayItem = {
  id: string;
  title: string;
  mins: number;
  period: PeriodId;
  fixed?: boolean;
  fixedLabel?: string;
};

export const PERIODS: { id: PeriodId; label: string; range: string }[] = [
  { id: 'morning', label: 'Morning', range: '6–12' },
  { id: 'midday', label: 'Midday', range: '12–15' },
  { id: 'afternoon', label: 'Afternoon', range: '15–18' },
  { id: 'evening', label: 'Evening', range: '18–' },
];

/** The day the demo plans into: work stops at 18:00. */
export const DAY_ENDS_AT = 18 * 60;
/** The clock the page opens on: 14:30 — a 3h 30m window. */
export const DEFAULT_FROM = 14 * 60 + 30;
export const MIN_WINDOW_MINUTES = 30;
/** The part of the day you can scrub through. */
export const CLOCK_MIN = 9 * 60;
export const CLOCK_MAX = DAY_ENDS_AT;

const PERIOD_ORDER: Record<PeriodId, number> = {
  morning: 0,
  midday: 1,
  afternoon: 2,
  evening: 3,
};

const STORE_KEY = 'dokkit-day-v2';

/** A real day: two anchors, 7h of flexible work, and 30 minutes to spare. */
const SAMPLE_ITEMS: DayItem[] = [
  {
    id: 'sample-visit',
    title: 'Site visit',
    mins: 60,
    period: 'morning',
    fixed: true,
    fixedLabel: '9:00am',
  },
  {
    id: 'sample-call',
    title: 'Client call',
    mins: 30,
    period: 'midday',
    fixed: true,
    fixedLabel: '11:30am',
  },
  {
    id: 'sample-lunch',
    title: 'Lunch',
    mins: 30,
    period: 'midday',
    fixed: true,
    fixedLabel: '12:30pm',
  },
  { id: 'sample-quote', title: 'Finish the Harbour St quote', mins: 60, period: 'morning' },
  { id: 'sample-henderson', title: 'Price the Henderson job', mins: 90, period: 'morning' },
  { id: 'sample-materials', title: 'Order the materials', mins: 45, period: 'afternoon' },
  { id: 'sample-michael', title: 'Call Michael', mins: 30, period: 'midday' },
  { id: 'sample-invoice', title: 'Invoice run', mins: 30, period: 'afternoon' },
  { id: 'sample-report', title: 'Write up the site report', mins: 60, period: 'afternoon' },
  { id: 'sample-crew', title: 'Prep tomorrow’s crew list', mins: 45, period: 'evening' },
];

const DURATION_RULES: { test: RegExp; mins: number }[] = [
  { test: /site visit|inspection|on site|install|measure/i, mins: 60 },
  { test: /quote|proposal|estimate|tender/i, mins: 45 },
  { test: /call|meeting|catch ?up|walk ?through/i, mins: 30 },
  { test: /invoice|paperwork|admin|order|receipt/i, mins: 30 },
  { test: /reply|email|follow ?up|text|message|send/i, mins: 15 },
];

const PERIOD_RULES: { test: RegExp; period: PeriodId }[] = [
  {
    test: /site visit|inspection|quote|proposal|estimate|measure|install|morning|early/i,
    period: 'morning',
  },
  { test: /call|meeting|lunch|noon|midday/i, period: 'midday' },
  { test: /invoice|admin|paperwork|order|pick ?up|supplier/i, period: 'afternoon' },
  { test: /reply|email|follow ?up|text|message|send/i, period: 'afternoon' },
  { test: /tonight|evening|dinner|after work/i, period: 'evening' },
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

function periodFromHour(hour: number): PeriodId {
  if (hour < 12) return 'morning';
  if (hour < 15) return 'midday';
  if (hour < 18) return 'afternoon';
  return 'evening';
}

function normaliseTitle(input: string) {
  const trimmed = input
    .replace(/\s+/g, ' ')
    .replace(/^[\s,.;:–-]+|[\s,.;:–-]+$/g, '')
    .trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function extractTime(text: string) {
  const withSuffix = text.match(/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
  if (withSuffix) {
    const hour = Number(withSuffix[1]);
    const minutes = withSuffix[2] ?? '00';
    return {
      label: `${hour}:${minutes}${withSuffix[3].toLowerCase()}`,
      hour,
      rest: text.replace(withSuffix[0], ' '),
    };
  }

  const bare = text.match(/\bat\s+(\d{1,2})(?::(\d{2}))?\b/i);
  if (bare) {
    const raw = Number(bare[1]);
    const minutes = bare[2] ?? '00';
    const hour = raw > 12 ? raw - 12 : raw;
    const suffix = raw > 12 || raw < 6 ? 'pm' : 'am';
    return {
      label: `${hour}:${minutes}${suffix}`,
      hour: raw > 12 ? raw : raw < 6 ? raw + 12 : raw,
      rest: text.replace(bare[0], ' '),
    };
  }

  return null;
}

function nextPeriod(counts: Record<PeriodId, number>): PeriodId {
  return PERIODS.map((period) => period.id).sort((a, b) => counts[a] - counts[b])[0];
}

function parseFragment(
  fragment: string,
  counts: Record<PeriodId, number>,
  seq: number
): DayItem | null {
  const time = extractTime(fragment);
  const stripped = normaliseTitle(time ? time.rest : fragment);
  if (!stripped) return null;

  const duration = DURATION_RULES.find((rule) => rule.test.test(stripped));
  const period = time
    ? periodFromHour(time.hour)
    : PERIOD_RULES.find((rule) => rule.test.test(stripped))?.period ?? nextPeriod(counts);

  counts[period] += 1;

  return {
    id: `item-${Date.now()}-${seq}`,
    title: stripped,
    mins: duration?.mins ?? 30,
    period,
    fixed: Boolean(time),
    fixedLabel: time?.label,
  };
}

type Plan = {
  placed: DayItem[];
  carrying: DayItem[];
  byPeriod: Record<PeriodId, DayItem[]>;
  used: number;
  capacity: number;
  percent: number;
  over: boolean;
};

type DayContextValue = {
  items: DayItem[];
  isSample: boolean;
  now: number;
  capacity: number;
  plan: Plan;
  readout: string;
  setNow: (minutes: number) => void;
  addText: (text: string) => void;
  removeItem: (id: string) => void;
  reset: () => void;
};

const DayContext = createContext<DayContextValue | null>(null);

function buildPlan(items: DayItem[], capacity: number): Plan {
  const sorted = [...items].sort(
    (a, b) =>
      PERIOD_ORDER[a.period] - PERIOD_ORDER[b.period] || Number(Boolean(b.fixed)) - Number(Boolean(a.fixed))
  );

  let used = 0;
  const placed: DayItem[] = [];
  const carrying: DayItem[] = [];

  for (const item of sorted) {
    // Commitments stay where they are; flexible work moves when the day is full.
    if (item.fixed || used + item.mins <= capacity) {
      placed.push(item);
      used += item.mins;
    } else {
      carrying.push(item);
    }
  }

  const byPeriod: Record<PeriodId, DayItem[]> = {
    morning: [],
    midday: [],
    afternoon: [],
    evening: [],
  };
  for (const item of placed) byPeriod[item.period].push(item);

  return {
    placed,
    carrying,
    byPeriod,
    used,
    capacity,
    percent: Math.round((used / capacity) * 100),
    over: used > capacity,
  };
}

function readDay(items: DayItem[], plan: Plan, isSample: boolean) {
  const left = formatMinutes(plan.capacity);
  const carried = plan.carrying.reduce((total, item) => total + item.mins, 0);

  if (isSample) {
    if (carried) {
      return `A sample day — ${left} left, ${formatMinutes(plan.used)} booked; ${formatMinutes(
        carried
      )} carries forward. Drag the day or type yours in.`;
    }
    return `A sample day — ${formatMinutes(plan.used)} of the ${left} left. Drag the day or type yours in.`;
  }
  if (!items.length) {
    return 'Nothing in yet. Tell me the day as it comes — commas are fine.';
  }
  if (plan.carrying.length) {
    return `${formatMinutes(plan.used)} booked, ${formatMinutes(
      carried
    )} over what's left. ${plan.carrying[0].title} can wait until tomorrow.`;
  }
  if (plan.over) {
    return `${formatMinutes(plan.used)} booked, ${formatMinutes(
      plan.used - plan.capacity
    )} more than the ${left} left. Fixed commitments stay; the rest can wait.`;
  }
  const spare = plan.capacity - plan.used;
  if (spare <= 20) {
    return `That's the whole day — ${formatMinutes(
      plan.used
    )} booked, nothing spare. Nothing dropped, either.`;
  }
  if (items.length >= 6) {
    return `${items.length} things in, and ${formatMinutes(
      spare
    )} to spare. That's not a day, it's a wish — two of these can move.`;
  }
  return `That fits. ${formatMinutes(spare)} spare — leave it spare.`;
}

export default function DayProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<DayItem[]>(SAMPLE_ITEMS);
  const [isSample, setIsSample] = useState(true);
  const [restored, setRestored] = useState(false);
  const [now, setNowMinutes] = useState(DEFAULT_FROM);

  // The day the reader typed is theirs for the session, across every page.
  // The read happens after the first paint, so server and client agree.
  useEffect(() => {
    const restore = () => {
      try {
        const raw = window.sessionStorage.getItem(STORE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as { items?: DayItem[]; isSample?: boolean };
          if (Array.isArray(saved.items)) setItems(saved.items);
          if (typeof saved.isSample === 'boolean') setIsSample(saved.isSample);
        }
      } catch {
        // Storage can be off; the sample day still works.
      }
      setRestored(true);
    };
    const timer = window.setTimeout(restore, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      window.sessionStorage.setItem(STORE_KEY, JSON.stringify({ items, isSample }));
    } catch {
      // Ignore a full or blocked store.
    }
  }, [items, isSample, restored]);

  const capacity = Math.max(MIN_WINDOW_MINUTES, DAY_ENDS_AT - now);
  const plan = useMemo(() => buildPlan(items, capacity), [items, capacity]);
  const readout = useMemo(() => readDay(items, plan, isSample), [items, plan, isSample]);

  const setNow = useCallback((minutes: number) => {
    setNowMinutes(Math.min(CLOCK_MAX, Math.max(CLOCK_MIN, Math.round(minutes))));
  }, []);

  const addText = useCallback(
    (text: string) => {
      const fragments = text
        .split(/,|;|\bthen\b|\n/i)
        .map((fragment) => fragment.trim())
        .filter(Boolean);
      if (!fragments.length) return;

      setItems((previous) => {
        const base = isSample ? [] : previous;
        const counts: Record<PeriodId, number> = {
          morning: 0,
          midday: 0,
          afternoon: 0,
          evening: 0,
        };
        for (const item of base) counts[item.period] += 1;

        const titles = new Set(base.map((item) => item.title.toLowerCase()));
        const next = [...base];

        fragments.forEach((fragment, index) => {
          const item = parseFragment(fragment, counts, index);
          if (!item) return;
          if (titles.has(item.title.toLowerCase())) return;
          titles.add(item.title.toLowerCase());
          next.push(item);
        });

        return next;
      });
      setIsSample(false);
    },
    [isSample]
  );

  const removeItem = useCallback((id: string) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
    setIsSample(false);
  }, []);

  const reset = useCallback(() => {
    setItems([]);
    setIsSample(false);
  }, []);

  const value = useMemo(
    () => ({
      items,
      isSample,
      now,
      capacity,
      plan,
      readout,
      setNow,
      addText,
      removeItem,
      reset,
    }),
    [items, isSample, now, capacity, plan, readout, setNow, addText, removeItem, reset]
  );

  return <DayContext.Provider value={value}>{children}</DayContext.Provider>;
}

export function useDay() {
  const context = useContext(DayContext);
  if (!context) throw new Error('useDay must be used inside DayProvider');
  return context;
}
