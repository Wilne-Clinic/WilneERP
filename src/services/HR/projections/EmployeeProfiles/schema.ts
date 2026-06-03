// src/services/HR/projections/EmployeeProfiles/schema.ts

export const StateType = "EmployeeProfiles";

export const OFFICIAL_DOCUMENT_TYPES = ["ID_CARD", "PASSPORT",] as const;
export type OfficialDocumentType = typeof OFFICIAL_DOCUMENT_TYPES[number];

export const GENDER_TYPES = ["MALE", "FEMALE", "OTHER"] as const;
export type GenderType = typeof GENDER_TYPES[number];

export const EMPLOYEE_STATUSES = ["ACTIVE", "PROBATION", "SUSPENDED", "TERMINATED"] as const;
export type EmployeeStatus = typeof EMPLOYEE_STATUSES[number];

export interface IEmployeeProfile {
  _id: string;
  officialDocumentID: string;
  officialDocumentType: OfficialDocumentType;
  officialDocumentExpiry: Date;

  firstname: string;
  lastname: string;
  name: string;
  birthdate: Date;
  gender: GenderType;

  email: string;
  mobile: string | null;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | null;

  departmentID: string | null;
  position: string | null;
  joiningDate: Date | null;
  status: EmployeeStatus;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
