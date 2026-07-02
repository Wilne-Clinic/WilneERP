// src/services/Identities/events/SessionInitiated.ts

import { IEvent } from "atomservices";
import { IdentityRole } from "@/services/Identities/projections/IdentityCredentials/schema";

export interface ISessionInitiatedEvent extends IEvent<{
  employeeID: string;
  identityID: string;
  roles: IdentityRole[];
  permissions: Record<string, any>;
  expiresAt: Date;
}> { }
