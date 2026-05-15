// src/services/

import { defineCommand, ICommand, } from "atomservices";
import { IPasswordSetEvent } from "../events/PasswordSet";
import { AggregateType, EventNames } from "../types";

export interface ISetPasswordCommand extends ICommand<IPasswordSetEvent> { }

export const { action: setPassword, handler: PasswordSetHandler } = defineCommand<ISetPasswordCommand, IPasswordSetEvent>({
  name: EventNames.PasswordSet,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command,
}));
