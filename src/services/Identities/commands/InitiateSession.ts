// src/services/Identities/commands/InitiateSession.ts

import { defineCommand, ICommand, } from "atomservices";
import { ISessionInitiatedEvent } from "../events/SessionInitiated";
import { AggregateType, EventNames } from "../types";

export interface IInitiateSessionCommand extends ICommand<ISessionInitiatedEvent, Omit<ISessionInitiatedEvent["payloads"], "expiresAt">> { }

export const { action: initiateSession, handler: SessionInitiatedHandler } = defineCommand<IInitiateSessionCommand, ISessionInitiatedEvent>({
  name: EventNames.SessionInitiated,
  aggregateType: AggregateType,
}).transform((command) => {
  const expiresAt = new Date(Date.now() + (7 * 24 * 3600 * 1000));
  return {
    ...command,
    payloads: {
      ...command.payloads,
      expiresAt,
    },
  };
});
