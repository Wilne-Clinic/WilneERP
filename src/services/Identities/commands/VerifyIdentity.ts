// src/services/Identities/commands/VerifyIdentity.ts

import { defineCommand, ICommand, } from "atomservices";
import { IIdentityVerifiedEvent } from "../events/IdentityVerified";
import { AggregateType, EventNames } from "../types";

export interface IVerifyIdentityCommand extends ICommand<IIdentityVerifiedEvent> { }

export const { action: verifyIdentity, handler: IdentityVerifiedHandler } = defineCommand<IVerifyIdentityCommand, IIdentityVerifiedEvent>({
  name: EventNames.IdentityVerified,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
