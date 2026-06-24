// src/services/Identities/commands/InitiateIdentity.ts

import { defineCommand, ICommand, } from "atomservices";
import { IIdentityInitiatedEvent } from "@/services/Identities/events/IdentityInitiated";
import { AggregateType, EventNames } from "../types";
import { IdentityRole } from "../projections/IdentityCredentials/schema";

export interface IInitiateIdentityCommand extends ICommand<IIdentityInitiatedEvent, {
  employeeID: string;
  hashed: string;
  roles?: IdentityRole[];
  forceReset?: boolean;
}, {
  sendEmail?: boolean;
}> { }

export const { action: initiateIdentity, handler: IdentityInitiatedHandler } = defineCommand<IInitiateIdentityCommand, IIdentityInitiatedEvent>({
  name: EventNames.IdentityInitiated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
  payloads: {
    ...command.payloads,
    roles: command.payloads.roles || [],
    forceReset: command.payloads.forceReset ?? true,
  },
  _metadata: {
    sendEmail: command._metadata?.sendEmail ?? true,
  },
}));
