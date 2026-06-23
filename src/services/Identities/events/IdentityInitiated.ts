// src/services/Identities/events/IdentityInitiated.ts

import { IEvent } from "atomservices";
import { IdentityRole } from "@/services/Identities/projections/IdentityCredentials/schema";

export interface IIdentityInitiatedEvent extends IEvent<{
  employeeID: string;
  hashed: string;
  roles: IdentityRole[]
  forceReset: boolean;
}, {
  sendEmail: boolean;
}> { }
