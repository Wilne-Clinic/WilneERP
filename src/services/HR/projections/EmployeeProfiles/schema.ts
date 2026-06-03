// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export const EMPLOYEE_STATUSES = ["DRAFT", "PROBATION", "ACTIVE", "SUSPENDED", "TERMINATED"] as const;
export type EmployeeStatus = typeof EMPLOYEE_STATUSES[number];

export const PAY_CYCLES = ["MONTHLY", "BIWEEKLY", "WEEKLY", "DAILY", "HOURLY"] as const;
export type PayCyclesType = typeof PAY_CYCLES[number];

export interface IEmployeeProfile {
  _id: string;

  email: string
  status: EmployeeStatus;
  departmentID: string | null;
  position: string | null;
  joiningDate: Date | null;

  compensation: {
    salary: number;
    salaryCycle: PayCyclesType;
  } | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
