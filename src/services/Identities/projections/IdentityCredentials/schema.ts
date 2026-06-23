// src/services/Identities/projections/IdentityCredentials/schema.ts

export const StateType = "IdentityCredentials";

export type IdentityRole = "Administrator" | "Employee" | "Customer";

export type IdentityStatus = "Active" | "Locked" | "Suspended";

export interface IIdentityCredentials {
  _id: string;
  hashed: string;
  permissions: Record<string, any>;
  roles: IdentityRole[];
  status: IdentityStatus;
  forceReset: boolean;
  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
