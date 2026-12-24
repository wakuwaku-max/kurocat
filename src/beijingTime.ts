/**
 * Beijing time helpers — timezone-safe, do NOT read the local system clock zone.
 * The host machine may be set to another timezone (e.g. US CST), so every value
 * below is resolved against the fixed `Asia/Shanghai` zone via Intl.
 */

const BEIJING_TIME_ZONE = 'Asia/Shanghai';

const fullBeijingFormatter = new Intl.DateTimeFormat('zh-CN', {
  timeZone: BEIJING_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const clockBeijingFormatter = new Intl.DateTimeFormat('zh-CN', {
  timeZone: BEIJING_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Format a date as a Beijing local timestamp, e.g. `2026-12-24 12:34:56`.
 * Intl's zh-CN parts are language-labelled, so we assemble the parts ourselves
 * to keep an unambiguous `YYYY-MM-DD HH:mm:ss` layout regardless of locale.
 */
export function formatBeijingNow(now: Date = new Date()): string {
  const parts = fullBeijingFormatter.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes): string => {
    const hit = parts.find((p) => p.type === type);
    return hit ? hit.value : '';
  };
  const date = `${get('year')}-${pad2(Number(get('month')))}-${pad2(Number(get('day')))}`;
  const time = `${pad2(Number(get('hour')))}:${pad2(Number(get('minute')))}:${pad2(Number(get('second')))}`;
  return `${date} ${time}`;
}

/** Format just the Beijing clock, e.g. `12:34:56`. */
export function formatBeijingClock(now: Date = new Date()): string {
  return clockBeijingFormatter.format(now);
}
