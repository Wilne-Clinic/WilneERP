// src/services/Users/projections/UserAccounts/schema.ts

export const StateName = "UserAccounts";

export interface IUserAccount {
  _id: string;
  email: string;
  name: string;
  permissions: Record<string, number>;
  status: "INITIAL" | "ACTIVE";
  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
