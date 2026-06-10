// src/services/HR/commands/UpdateEmployee.ts

import { defineCommand, ICommand, } from "atomservices";
import { IEmployeeUpdatedEvent } from "../events/EmployeeUpdated";
import { AggregateType, EventNames } from "../types";

export interface IUpdateEmployeeCommand extends ICommand<IEmployeeUpdatedEvent> { }

export const { action: updateEmployee, handler: EmployeeUpdatedHandler } = defineCommand<IUpdateEmployeeCommand, IEmployeeUpdatedEvent>({
  name: EventNames.EmployeeUpdated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
