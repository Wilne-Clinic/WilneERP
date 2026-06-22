// src/services/Identities/events/IdentityInitiated.ts

import { IEvent } from "atomservices";

export interface ISessionInitiatedEvent extends IEvent<{
  identityID: string;
  employeeID: string;
  name: string;
  email: string;
  permissions: Record<string, any>;
  managerID: string | null;
}> { }
