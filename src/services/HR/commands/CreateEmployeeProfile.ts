// src/services/HR/commands/CreateEmployeeProfile.ts

import { defineCommand, ICommand, } from "atomservices";
import { IEmployeeProfileCreatedEvent } from "../events/EmployeeProfileCreated";
import { AggregateType, EventNames } from "../types";

export interface ICreateEmployeeProfileCommand extends ICommand<IEmployeeProfileCreatedEvent> { }

export const { action: createEmployeeProfile, handler: EmployeeProfileCreatedHandler } = defineCommand<ICreateEmployeeProfileCommand, IEmployeeProfileCreatedEvent>({
  name: EventNames.EmployeeProfileCreated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
  payloads: {
    ...command.payloads,
    email: command.payloads.email.trim().toLowerCase(),
  },
}));
