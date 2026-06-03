// src/services/HR/projections/PersonalProfiles/schema.ts

export const StateType = "PersonalProfiles";

export const OFFICIAL_DOCUMENT_TYPES = ["Citizen ID", "Passport",] as const;
export type OfficialDocumentType = typeof OFFICIAL_DOCUMENT_TYPES[number];

export const GENDER_TYPES = ["Male", "Female", "Others"] as const;
export type GenderType = typeof GENDER_TYPES[number];

export interface IPersonalProfile {
  _id: string;
  officialDocumentID: string;
  officialDocumentType: OfficialDocumentType;
  officialDocumentExpiry: Date;

  firstname: string;
  lastname: string;
  name: string;
  birthdate: Date;
  gender: GenderType;

  email: string | null;
  mobile: string | null;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
