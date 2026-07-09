// src/lib/dt.ts

// Date Time Utilities

export const transformToUTCDate = (localDate: Date): Date => new Date(Date.UTC(
  localDate.getFullYear(),
  localDate.getMonth(),
  localDate.getDate(),
  0, 0, 0, 0
));

export const toUTCDateString = (d: Date): string =>
  `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;

// Shifts an instant by a timezone offset (in hours) so its UTC getters read as
// local time. Used to bucket events by an employee's local calendar day.
export const toLocalDate = (at: Date, timezoneOffsetHours: number): Date =>
  new Date(at.getTime() + timezoneOffsetHours * 3600 * 1000);

export interface ITimeIntervals {
  start: Date;
  msIntervals: number[]; // Intervals in Milliseconds
  end?: Date;
  isActive?: boolean; // Optional, indicates if the first interval is active
}

export const reduceTimeIntervals = (intervals: ITimeIntervals): {
  isActive: boolean;
  start: Date;
  end?: Date;
}[] => {
  const reduced = intervals.msIntervals.reduce((result: { isActive: boolean; start: Date; end?: Date; }[], ms) => {
    const lastInterval = result[result.length - 1];
    const nextIntervalStart = new Date(lastInterval.start.getTime() + ms);
    lastInterval.end = nextIntervalStart;

    result.push({
      start: nextIntervalStart,
      isActive: !lastInterval.isActive,
    });
    return result;
  }, [{ start: intervals.start, isActive: intervals.isActive ?? true }]);

  if (intervals.end) {
    const lastInterval = reduced[reduced.length - 1];
    lastInterval.end = intervals.end;
  }

  return reduced;
}

export const getActiveDuration = (timeIntervals: ITimeIntervals, now: Date = new Date()): number => {
  const segments = reduceTimeIntervals(timeIntervals);

  return segments.reduce((total, segment) => {
    if (!segment.isActive) return total;
    const end = segment.end ?? now;
    return total + Math.max(0, end.getTime() - segment.start.getTime());
  }, 0);
};

export const formatDuration = (ms: number, withSeconds = true): string => {
  if (ms <= 0) return withSeconds ? "0s" : "0m";

  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (hours > 0 || minutes > 0) parts.push(`${minutes}m`);
  if (withSeconds || parts.length === 0) parts.push(`${seconds}s`);
  return parts.join(" ");
};

export const formatClock = (ms: number): string => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((value) => value.toString().padStart(2, "0"))
    .join(":");
};
