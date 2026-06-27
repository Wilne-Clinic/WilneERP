// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export const EMPLOYEE_STATUSES = ["Draft", "Probation", "Active", "Suspended", "Terminated"] as const;
export type EmployeeStatus = typeof EMPLOYEE_STATUSES[number];

export const PAY_CYCLES = ["Monthly", "Weekly", "Daily", "Hourly"] as const;
export type PayCyclesType = typeof PAY_CYCLES[number];

export const EMPLOYMENT_TYPES = ["FullTime", "Contract", "Internship"] as const;
export type EmploymentType = typeof EMPLOYMENT_TYPES[number];

export type DayOfWeek = "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";

export interface IFixedHours {
  type: "Fixed";
  start: string;
  end: string;
}

export interface IFlexibleHours {
  type: "Flexible";
  start: string;
  late: string;
  hours: number;
}

export interface IAsynchronousHours {
  type: "Asynchronous";
}

export type WorkHours = IFixedHours | IFlexibleHours | IAsynchronousHours;

export interface IOfficeSchedule {
  timezone: string;
  officeHours: Partial<Record<DayOfWeek, WorkHours>>;
}

export interface IEmployeeProfile {
  _id: string;

  name: string;
  email: string | null;
  mobile: string | null;
  status: EmployeeStatus;

  position: string | null;
  departmentID: string | null;
  managerID: string | null;
  officeSchedule: IOfficeSchedule;

  compensation: {
    type: EmploymentType;
    rate: number;
    cycle: PayCyclesType;
    contractStart: Date;
    contractEnd?: Date;
  } | null;

  leaveAllowances: {
    annualLeaveAllowance: number;
    sickLeaveAllowance: number;
  } | null;

  identityID: string | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
