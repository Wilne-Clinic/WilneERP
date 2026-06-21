// src/services/Identities/commands/InitiateIdentity.ts

import { defineCommand, ICommand, } from "atomservices";
import { IIdentityInitiatedEvent } from "../events/IdentityInitiated";
import { AggregateType, EventNames } from "../types";

export interface IInitiateIdentityCommand extends ICommand<IIdentityInitiatedEvent, {
  hashed: string;
  employeeID: string;
  requiredReset?: boolean;
}, {}> { }

export const { action: initiateIdentity, handler: IdentityInitiatedHandler } = defineCommand<IInitiateIdentityCommand, IIdentityInitiatedEvent>({
  name: EventNames.IdentityInitiated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
  payloads: {
    ...command.payloads,
    requiredReset: command.payloads.requiredReset ?? false,
  },
}));
