// src/services/Identities/events/IdentityInitiated.ts

import { IEvent } from "atomservices";

export interface IIdentityInitiatedEvent extends IEvent<{
  email: string;
  name: string;
  roles: string[];
  permissions: Record<string, any>;
}> { }
