// src/services/Workdays/projections/EmployeeWorkdays/schema.ts

export const StateType = "EmployeeWorkdays";

export type WorkdayStatus =
  | "NotArrived"
  | "Present"
  | "Late"
  | "OnBreak"
  | "OffDuty"
  | "Leave"
  | "Absent"

export interface IEmployeeWorkday {
  _id: string;
  employeeName: string;
  department: string;
  status: WorkdayStatus;

  timedIn?: Date;
  timedOut?: Date;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
