import { WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

export const isTimeLate = (params: {
  timezone: number;
  workingHours: WorkingHours;
  at?: Date;
}): boolean => {
  const { timezone, workingHours, at = new Date() } = params;

  if (workingHours.type === "ROWE") return false;

  const local = new Date(at.getTime() + (timezone * 3600 * 1000));
  const localMinutes = local.getUTCHours() * 60 + local.getUTCMinutes();

  return localMinutes > toMinutes(workingHours.late);
};
