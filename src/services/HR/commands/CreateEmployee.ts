// src/services/HR/commands/CreateEmployee.ts

import { defineCommand, ICommand, } from "atomservices";
import { IEmployeeCreatedEvent } from "../events/EmployeeCreated";
import { AggregateType, EventNames } from "../types";

export interface ICreateEmployeeCommand extends ICommand<IEmployeeCreatedEvent> { }

export const { action: createEmployee, handler: EmployeeCreatedHandler } = defineCommand<ICreateEmployeeCommand, IEmployeeCreatedEvent>({
  name: EventNames.EmployeeCreated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
