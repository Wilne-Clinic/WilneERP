// src/services/Workdays/projections/EmployeeWorkdays/schema.ts

export const StateType = "EmployeeWorkdays";

export type WorkdayStatus =
  | "NotArrived"  // scheduled today, not yet timed in
  | "OnDuty"      // timed in and currently working
  | "OnBreak"     // timed in but paused (e.g. lunch)
  | "CheckedOut"  // timed out, workday completed
  | "OnLeave"     // approved leave for the day
  | "Absent"      // unexcused no-show on a working day
  | "DayOff"      // not scheduled to work (rest day)

export interface IEmployeeWorkday {
  _id: string;
  employeeName: string;
  department: string;
  status: WorkdayStatus;

  // Lateness is a separate axis from the live status: an employee can be
  // OnDuty/OnBreak/CheckedOut and still have arrived late.
  isLate?: boolean;

  timedIn?: Date;
  timedOut?: Date;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
