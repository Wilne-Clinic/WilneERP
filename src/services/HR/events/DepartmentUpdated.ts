// src/services/HR/events/DepartmentUpdated.ts

import { IEvent } from "atomservices";

export interface IDepartmentUpdatedEvent extends IEvent<{
  name: string;
  headID: string | null;
  asstHeadID: string | null;
}> { }
