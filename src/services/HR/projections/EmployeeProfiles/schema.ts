// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export const EMPLOYEE_STATUSES = ["Draft", "Probation", "Active", "Suspended", "Terminated"] as const;
export type EmployeeStatus = typeof EMPLOYEE_STATUSES[number];

export const PAY_CYCLES = ["Monthly", "Weekly", "Daily", "Hourly"] as const;
export type PayCyclesType = typeof PAY_CYCLES[number];

export interface IEmployeeProfile {
  _id: string;

  name: string;
  email: string;
  mobile: string;

  departmentID: string | null;
  position: string | null;
  supervisorID: string | null;
  status: EmployeeStatus;
  joiningDate: Date | null;

  payroll: {
    salary: number;
    salaryCycle: PayCyclesType;
  } | null;

  compensation: {
    annualLeaveAllowance: number;
    sickLeaveAllowance: number;
  } | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
