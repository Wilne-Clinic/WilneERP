// src/services/Workdays/projections/EmployeeWorkdays/schema.ts

export const StateType = "EmployeeWorkdays";

export type WorkdayStatus =
  | "Scheduled"
  | "OnDuty"
  | "Completed"
  | "OnLeave"
  | "Absent"
  | "DayOff";

export interface IEmployeeWorkday {
  _id: string;
  employeeName: string;
  departmentID: string | null;
  status: WorkdayStatus;
  isLate: boolean;

  timedIn?: Date;
  timedOut?: Date;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
