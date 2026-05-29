// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export type EmployeeStatus = "ACTIVE" | "PROBATION" | "SUSPENDED" | "TERMINATED";

export interface IEmployeeProfile {
  _id: string;
  officialID: string;
  officialDocumentType: string;
  officialDocumentExpiry: Date;

  fName: string;
  lName: string | null;
  name: string;
  birthdate: Date;
  gender: string;

  email: string;
  mobile: string | null;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | null;

  status: EmployeeStatus;
  joinedAt: Date;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
