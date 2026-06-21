// src/services/Identities/projections/IdentityCredentials/schema.ts

export const StateType = "IdentityCredentials";

export interface IIdentityCredentials {
  _id: string;

  hashed: string;
  permissions: Record<string, any>;
  status: "Active" | "LOCKED" | "VIOLATED";

  employeeID: string;
  requiredReset: boolean;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
