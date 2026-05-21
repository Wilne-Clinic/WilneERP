// src/services/Identities/projections/IdentityAccounts/schema.ts

export const StateType = "IdentityAccounts";

export interface IIdentityAccount {
  _id: string;
  email: string;
  mobile: string;
  name: string;
  roles: string[];
  permissions: Record<string, number>;
  isVerified: boolean;
  status: "INITIAL" | "ACTIVE";
  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
