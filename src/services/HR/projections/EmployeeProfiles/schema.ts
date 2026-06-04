// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export const EMPLOYEE_STATUSES = ["Draft", "Probation", "Active", "Suspended", "Terminated"] as const;
export type EmployeeStatus = typeof EMPLOYEE_STATUSES[number];

export const PAY_CYCLES = ["Monthly", "Weekly", "Daily", "Hourly"] as const;
export type PayCyclesType = typeof PAY_CYCLES[number];

export interface IEmployeeProfile {
  _id: string;
  
  departmentID: string | null;
  position: string | null;
  joiningDate: Date | null;
  supervisorID: string | null;
  status: EmployeeStatus;

  compensation: {
    annualLeaveAllowance: number;
    sickLeaveAllowance: number;
    salary: number;
    salaryCycle: PayCyclesType;
  } | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
