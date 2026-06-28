// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export const EMPLOYEE_STATUSES = ["Draft", "Probation", "Active", "Suspended", "Terminated"] as const;
export type EmployeeStatus = typeof EMPLOYEE_STATUSES[number];

export const PAY_CYCLES = ["Monthly", "Weekly", "Daily", "Hourly"] as const;
export type PayCyclesType = typeof PAY_CYCLES[number];

export const EMPLOYMENT_TYPES = ["FullTime", "Contract", "Internship"] as const;
export type EmploymentType = typeof EMPLOYMENT_TYPES[number];

export type DayOfWeek = "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";

/** Default timezone (UTC offset in hours) applied when an employee has no timezone set yet. */
export const DEFAULT_TIMEZONE = 7;

export interface IFixedHours {
  type: "Fixed";
  start: string;
  late: string;
  end: string;
}

export interface IFlexibleHours {
  type: "Flexible";
  start: string;
  late: string;
  hours: number;
}

// Result-Only Work Environment
export interface IROWE {
  type: "ROWE";
}

export type WorkingHours = IFixedHours | IFlexibleHours | IROWE;

export interface ICompensation {
  contact: {
    type: EmploymentType;
    rate: number;
    cycle: PayCyclesType;
    start: Date;
    end?: Date;
  };
  leaves: {
    annualLeaveAllowance: number;
    sickLeaveAllowance: number;
    restdays: number;
  };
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
  timezone: number;
  officeHours: Partial<Record<DayOfWeek, WorkingHours>>;

  compensation: ICompensation | null;

  identityID: string | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
