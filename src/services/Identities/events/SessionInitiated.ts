// src/services/Identities/events/SessionInitiated.ts

import { IEvent } from "atomservices";
import { IdentityRole } from "@/services/Identities/projections/IdentityCredentials/schema";

export interface ISessionInitiatedEvent extends IEvent<{
  identityID: string;
  employeeID: string;
  name: string;
  email: string;
  permissions: Record<string, any>;
  roles: IdentityRole[];
  managerID: string | null;
  expiresAt: Date;
}> { }
