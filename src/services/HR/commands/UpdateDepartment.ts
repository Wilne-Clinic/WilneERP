// src/services/HR/commands/UpdateDepartment.ts

import { defineCommand, ICommand, } from "atomservices";
import { IDepartmentUpdatedEvent } from "../events/DepartmentUpdated";
import { AggregateType, EventNames } from "../types";

export interface IUpdateDepartmentCommand extends ICommand<IDepartmentUpdatedEvent> { }

export const { action: updateDepartment, handler: DepartmentUpdatedHandler } = defineCommand<IUpdateDepartmentCommand, IDepartmentUpdatedEvent>({
  name: EventNames.DepartmentUpdated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
