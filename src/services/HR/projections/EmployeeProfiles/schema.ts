// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export type EmployeeStatus = "ACTIVE" | "PROBATION" | "SUSPENDED" | "TERMINATED";

export interface IEmployeeProfile {
  _id: string;
  employeeID: string;
  fName: string;
  lName: string;
  name: string;
  email: string;
  mobile: string;
  officialID: string;
  status: EmployeeStatus;
  joinedAt: Date;
  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
