// src/services/HR/projections/PersonalProfiles/schema.ts

export const StateType = "PersonalProfiles";

export const GENDER_TYPES = ["Male", "Female", "Others"] as const;
export type GenderType = typeof GENDER_TYPES[number];

export const MARITAL_STATUS = ["Single", "Married", "Widowed", "Divorced"] as const;
export type MaritalStatus = typeof MARITAL_STATUS[number];

export interface IPersonalProfile {
  _id: string;

  firstname: string | null;
  lastname: string | null;
  birthdate: Date | null;
  gender: GenderType | null;
  marital: MaritalStatus | null;

  nationality: string | null;
  citizenID: string | null;
  passport: string | null;

  personalEmail: string | null;
  personalMobile: string | null;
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
