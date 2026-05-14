// src/services/

import { defineCommand, ICommand, } from "atomservices";
import { scryptSync, randomBytes } from "node:crypto";
import { IPasswordSetEvent } from "../events/PasswordSet";
import { AggregateType, EventNames } from "../types";

const KEY_LENGTH = 64;
const SALT_LENGTH = 16;

export interface ISetPasswordCommand extends ICommand<
  IPasswordSetEvent,
  {
    password: string;
  }
> { }

const hashPassword = (password: string) => {
  const salt = randomBytes(SALT_LENGTH).toString("hex");

  const hashed = scryptSync(password, salt, KEY_LENGTH, {
    N: 16384,
    r: 8,
    p: 1
  }).toString("hex");

  return { salt, hashed };
};

export const { action: setPassword, handler: PasswordSetHandler } = defineCommand<ISetPasswordCommand, IPasswordSetEvent>({
  name: EventNames.PasswordSet,
  aggregateType: AggregateType,
}).transform((command) => {
  const { salt, hashed } = hashPassword(command.payloads.password);

  return {
    ...command,
    payloads: {
      salt,
      hashed,
    },
  };
});
