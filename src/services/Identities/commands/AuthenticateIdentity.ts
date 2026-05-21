// src/services/Identities/commands/AuthenticateIdentity.ts

import { defineCommand, ICommand, } from "atomservices";
import { IIdentityAuthenticatedEvent } from "../events/IdentityAuthenticated";
import { AggregateType, EventNames } from "../types";

export interface IAuthenticateIdentityCommand extends ICommand<
  IIdentityAuthenticatedEvent,
  {
    strategy: "password" | "verification_code" | "pin";
  }
> { }

export const { action: authenticateIdentity, handler: AuthenticateIdentityHandler } = defineCommand<IAuthenticateIdentityCommand, IIdentityAuthenticatedEvent>({
  name: EventNames.IdentityAuthenticated,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
  payloads: {
    strategy: command.payloads.strategy,
    sessionID: crypto.randomUUID(),
  },
}));
