import type { DayItem } from './DayContext';

/** The working day the rail shows: 09:00 to 18:00. */
export const DAY_START = 9 * 60;
export const DAY_END = 18 * 60;
export const DAY_MINUTES = DAY_END - DAY_START;

export type DayBlock = {
  id: string;
  title: string;
  mins: number;
  start: number;
  end: number;
  fixed: boolean;
  label?: string;
  carried?: boolean;
};

export type DayGap = { start: number; end: number };

export type DayLayout = {
  blocks: DayBlock[];
  carried: DayBlock[];
  gaps: DayGap[];
  used: number;
  spare: number;
};

/** "9:00am" → 540. Returns null when the label is not a clock time. */
export function minutesFromLabel(label?: string): number | null {
  if (!label) return null;
  const match = label.match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i);
  if (!match) return null;
  let hour = Number(match[1]) % 12;
  if (match[3].toLowerCase() === 'pm') hour += 12;
  return hour * 60 + Number(match[2]);
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function gapsOf(busy: [number, number][]): DayGap[] {
  const gaps: DayGap[] = [];
  let cursor = DAY_START;
  for (const [start, end] of [...busy].sort((a, b) => a[0] - b[0])) {
    if (start - cursor >= 15) gaps.push({ start: cursor, end: start });
    cursor = Math.max(cursor, end);
  }
  if (DAY_END - cursor >= 15) gaps.push({ start: cursor, end: DAY_END });
  return gaps;
}

/**
 * Builds one day. Fixed commitments keep their clock time; flexible work takes
 * the first room that holds it; anything left over is carried to tomorrow with
 * its time still on it.
 */
export function layoutDay(items: DayItem[]): DayLayout {
  const busy: [number, number][] = [];
  const blocks: DayBlock[] = [];
  const flexible: DayItem[] = [];

  for (const item of items) {
    const at = item.fixed ? minutesFromLabel(item.fixedLabel) : null;
    if (at === null) {
      flexible.push(item);
      continue;
    }
    const room = Math.min(item.mins, DAY_MINUTES);
    const start = clamp(at, DAY_START, DAY_END - room);
    busy.push([start, start + item.mins]);
    blocks.push({
      id: item.id,
      title: item.title,
      mins: item.mins,
      start,
      end: start + item.mins,
      fixed: true,
      label: item.fixedLabel,
    });
  }

  busy.sort((a, b) => a[0] - b[0]);

  const firstRoom = (mins: number) => {
    let cursor = DAY_START;
    for (const [busyStart, busyEnd] of busy) {
      if (busyStart - cursor >= mins) return cursor;
      cursor = Math.max(cursor, busyEnd);
    }
    return DAY_END - cursor >= mins ? cursor : null;
  };

  const carried: DayBlock[] = [];

  for (const item of flexible) {
    const start = firstRoom(item.mins);
    if (start === null) {
      carried.push({
        id: item.id,
        title: item.title,
        mins: item.mins,
        start: 0,
        end: 0,
        fixed: false,
        carried: true,
      });
      continue;
    }
    busy.push([start, start + item.mins]);
    busy.sort((a, b) => a[0] - b[0]);
    blocks.push({
      id: item.id,
      title: item.title,
      mins: item.mins,
      start,
      end: start + item.mins,
      fixed: false,
    });
  }

  blocks.sort((a, b) => a.start - b.start);
  const used = blocks.reduce((total, block) => total + block.mins, 0);

  return {
    blocks,
    carried,
    gaps: gapsOf(busy),
    used,
    spare: Math.max(0, DAY_MINUTES - used),
  };
}
