// src/services/Identities/commands/InitiateSession.ts

import { defineCommand, ICommand, } from "atomservices";
import { ISessionInitiatedEvent } from "../events/SessionInitiated";
import { AggregateType, EventNames } from "../types";

export interface IInitiateSessionCommand extends ICommand<ISessionInitiatedEvent> { }

export const { action: initiateSession, handler: SessionInitiatedHandler } = defineCommand<IInitiateSessionCommand, ISessionInitiatedEvent>({
  name: EventNames.SessionInitiated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
