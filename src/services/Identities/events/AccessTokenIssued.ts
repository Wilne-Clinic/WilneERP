// src/services/Identities/events/AuthenticatedToken.ts

import { IEvent } from "atomservices";

export interface IAuthenticatedTokenEvent extends IEvent<{
  name: string;
  roles: string[];
  permissions: Record<string, any>;
}> { }
