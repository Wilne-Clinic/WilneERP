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

export interface IProcessTime {
  start: Date;
  end?: Date;
  pauses?: { start: Date; end?: Date; }[];
}

// Elapsed time minus any paused time, capped at `process.end` (or `now` if
// the process is still running). Each pause is capped the same way, so an
// unclosed pause on a finished process doesn't count past that process's end.
export const getActiveDuration = (process: IProcessTime, now: Date): number => {
  const end = process.end ?? now;
  const elapsed = end.getTime() - process.start.getTime();

  const paused = (process.pauses ?? []).reduce((sum, pause) => {
    const pauseEnd = pause.end ?? end;
    return sum + Math.max(0, pauseEnd.getTime() - pause.start.getTime());
  }, 0);

  return Math.max(0, elapsed - paused);
};

export const formatDuration = (ms: number, withSeconds = false): string => {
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
