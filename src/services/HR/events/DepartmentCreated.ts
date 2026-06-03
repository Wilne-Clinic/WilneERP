// src/services/HR/events/DepartmentCreated.ts

import { IEvent } from "atomservices";

export interface IDepartmentCreatedEvent extends IEvent<{
  name: string;
  managerID: string | null;
  description: string | null;
}> { }
