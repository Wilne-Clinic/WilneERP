// src/services/Identities/events/IdentityAuthenticated.ts

import { IEvent } from "atomservices";

export interface IIdentityAuthenticatedEvent extends IEvent<{
  sessionID: string;
  strategy: "password" | "verification_code" | "pin";
}> { }
