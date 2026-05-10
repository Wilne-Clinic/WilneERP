// src/services/Users/commands/InitiateUser.ts

import { defineCommand, ICommand, } from "atomservices";
import { IUserInitiatedEvent } from "../events/UserInitiated";
import { AggregateType, EventNames } from "../types";

export interface IInitiateUserCommand extends ICommand<IUserInitiatedEvent> { }

export const { action: initiateUser, handler: UserInitiatedHandler } = defineCommand<IInitiateUserCommand, IUserInitiatedEvent>({
  name: EventNames.UserInitiated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
