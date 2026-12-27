export const IST_TIMEZONE = 'Asia/Kolkata';

// Exact midnight moments in Asia/Kolkata (+05:30)
export const NEW_YEAR_2027_ISO = '2027-01-01T00:00:00+05:30';
export const BIRTHDAY_2027_ISO = '2027-03-03T00:00:00+05:30';

/**
 * Returns the current date/time parts in Asia/Kolkata.
 */
export function getKolkataNowParts(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now).reduce((acc, part) => {
    if (part.type !== 'literal') {
      acc[part.type] = part.value;
    }
    return acc;
  }, {});

  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

/**
 * Computes countdown breakdown to a target ISO timestamp (with +05:30 offset).
 */
export function getCountdownTo(targetIso, now = new Date()) {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - now.getTime();

  if (diff <= 0) {
    return {
      isReached: true,
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isReached: false,
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * Formats current Asia/Kolkata time nicely for editorial display.
 */
export function formatKolkataClock(now = new Date()) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);
}
