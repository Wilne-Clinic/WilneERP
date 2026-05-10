// src/services/Users/events/UserInitiated.ts

import { IEvent } from "atomservices";

export interface IUserInitiatedEvent extends IEvent<{
  email: string;
  name: string;
  permissions: Record<string, any>;
}> { }
