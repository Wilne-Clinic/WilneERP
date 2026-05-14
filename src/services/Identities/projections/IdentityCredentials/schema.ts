// src/services/Identities/projections/IdentityCredentials/schema.ts

export const StateType = "IdentityCredentials";

export interface IIdentityCredentials {
  _id: string;
  _version: number;
  _createdAt: Date;
  _createdBy: string;
  _updatedAt: Date;
  _updatedBy: string;
}
