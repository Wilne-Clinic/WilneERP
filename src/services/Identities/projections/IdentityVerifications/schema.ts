// src/services/Identities/projections/IdentityVerifications/schema.ts

export const StateType = "IdentityVerifications";

export interface IIdentityVerification {
  _id: string;
  email: string;
  referenceCode: string;
  verificationCode: string;
  expiresAt: Date;
  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
