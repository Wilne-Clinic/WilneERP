// src/services/Identities/events/IdentityInitiated.ts

import { IEvent } from "atomservices";

export interface IIdentityInitiatedEvent extends IEvent<{
  hashed: string;
  employeeID: string;
  requiredReset: boolean;
}> { }
