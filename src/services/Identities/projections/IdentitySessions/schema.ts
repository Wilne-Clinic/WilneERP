// src/services/Identities/projections/IdentitySession/schema.ts

import { IdentityRole } from "@/services/Identities/projections/IdentityCredentials/schema";

export const StateType = "IdentitySessions";

export interface IIdentitySessions {
  _id: string;
  employeeID: string;
  identityID: string;
  roles: IdentityRole[];
  permissions: Record<string, any>;
  expiresAt: Date;
  _createdBy: string;
  _createdAt: Date;
  _updatedAt: Date;
  _updatedBy: string;
  _version: number;
}
