// src/services/Identities/projections/IdentitySession/schema.ts

export const StateType = "IdentitySessions";

export interface IIdentitySessions {
  _id: string;
  employeeID: string;
  name: string;
  email: string;
  permissions: Record<string, any>;
  expiresAt: Date;
}
