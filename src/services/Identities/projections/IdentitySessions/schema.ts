// src/services/Identities/projections/IdentitySession/schema.ts

import { IdentityRole } from "@/services/Identities/projections/IdentityCredentials/schema";

export const StateType = "IdentitySessions";

export interface IIdentitySessions {
  _id: string;
  employeeID: string;
  identityID: string;
  name: string;
  email: string;
  permissions: Record<string, any>;
  roles: IdentityRole[];
  expiresAt: Date;
}
