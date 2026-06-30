import { WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

/**
 * Determine whether a time-in instant counts as late for a given schedule.
 *
 * `timezone` is a fixed UTC offset in hours (e.g. 7, or 5.5 for half-hour
 * zones). Because it is a fixed offset we can convert the instant to local
 * wall-clock minutes with plain arithmetic — no IANA database or DST handling
 * required. Lateness is measured against the schedule's `late` grace cutoff;
 * ROWE has no schedule and is therefore never late.
 */
export const isTimeLate = (params: {
  timezone: number;
  workingHours: WorkingHours;
  at?: Date;
}): boolean => {
  const { timezone, workingHours, at = new Date() } = params;

  if (workingHours.type === "ROWE") return false;

  const local = new Date(at.getTime() + timezone * 3_600_000);
  const localMinutes = local.getUTCHours() * 60 + local.getUTCMinutes();

  return localMinutes > toMinutes(workingHours.late);
};
