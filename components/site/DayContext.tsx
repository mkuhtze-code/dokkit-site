'use client';

import {
  createContext,
  useCallback,
  useContext,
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

/** The working window the demo holds for you: 3h 30m. */
export const WINDOW_MINUTES = 210;

const PERIOD_ORDER: Record<PeriodId, number> = {
  morning: 0,
  midday: 1,
  afternoon: 2,
  evening: 3,
};

const SAMPLE_ITEMS: DayItem[] = [
  { id: 'sample-quote', title: 'Finish the Harbour St quote', mins: 45, period: 'morning' },
  {
    id: 'sample-visit',
    title: 'Site visit',
    mins: 60,
    period: 'morning',
    fixed: true,
    fixedLabel: '9am',
  },
  { id: 'sample-invoice', title: 'Invoice run', mins: 30, period: 'afternoon' },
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
  percent: number;
};

type DayContextValue = {
  items: DayItem[];
  isSample: boolean;
  plan: Plan;
  readout: string;
  addText: (text: string) => void;
  removeItem: (id: string) => void;
  reset: () => void;
};

const DayContext = createContext<DayContextValue | null>(null);

function buildPlan(items: DayItem[]): Plan {
  const sorted = [...items].sort(
    (a, b) =>
      PERIOD_ORDER[a.period] - PERIOD_ORDER[b.period] || Number(Boolean(b.fixed)) - Number(Boolean(a.fixed))
  );

  let used = 0;
  const placed: DayItem[] = [];
  const carrying: DayItem[] = [];

  for (const item of sorted) {
    // Commitments stay where they are; flexible work moves when the day is full.
    if (item.fixed || used + item.mins <= WINDOW_MINUTES) {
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
    percent: Math.round((used / WINDOW_MINUTES) * 100),
  };
}

function readDay(items: DayItem[], plan: Plan, isSample: boolean) {
  if (isSample) {
    return `A sample day — ${formatMinutes(plan.used)} of a ${formatMinutes(
      WINDOW_MINUTES
    )} window. Type yours in and it replaces this.`;
  }
  if (!items.length) {
    return 'Nothing in yet. Tell me the day as it comes — commas are fine.';
  }
  if (plan.carrying.length) {
    const first = plan.carrying[0];
    const excess = plan.carrying.reduce((total, item) => total + item.mins, 0);
    return `${formatMinutes(plan.used)} booked, ${formatMinutes(
      excess
    )} more than the day holds. ${first.title} can wait until tomorrow.`;
  }
  const spare = WINDOW_MINUTES - plan.used;
  if (spare <= 20) {
    return `That's the whole window — ${formatMinutes(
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

  const plan = useMemo(() => buildPlan(items), [items]);
  const readout = useMemo(() => readDay(items, plan, isSample), [items, plan, isSample]);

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
    () => ({ items, isSample, plan, readout, addText, removeItem, reset }),
    [items, isSample, plan, readout, addText, removeItem, reset]
  );

  return <DayContext.Provider value={value}>{children}</DayContext.Provider>;
}

export function useDay() {
  const context = useContext(DayContext);
  if (!context) throw new Error('useDay must be used inside DayProvider');
  return context;
}
