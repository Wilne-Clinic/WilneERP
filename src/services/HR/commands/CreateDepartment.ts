// src/services/HR/commands/CreateDepartment.ts

import { defineCommand, ICommand, } from "atomservices";
import { IDepartmentCreatedEvent } from "../events/DepartmentCreated";
import { AggregateType, EventNames } from "../types";

export interface ICreateDepartmentCommand extends ICommand<IDepartmentCreatedEvent> { }

export const { action: createDepartment, handler: DepartmentCreatedHandler } = defineCommand<ICreateDepartmentCommand, IDepartmentCreatedEvent>({
  name: EventNames.DepartmentCreated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
