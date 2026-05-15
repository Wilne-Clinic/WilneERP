// src/services/Identities/projections/IdentityCredentials/schema.ts

export const StateType = "IdentityCredentials";

export interface IIdentityCredential {
  _id: string;
  hashed: string;
  _version: number;
  _createdAt: Date;
  _createdBy: string;
  _updatedAt: Date;
  _updatedBy: string;
}
