// src/services/Users/commands/SendVerificationCode.ts

import { defineCommand, ICommand, } from "atomservices";
import { IVerificationCodeSentEvent } from "../events/VerificationCodeSent";
import { AggregateType, EventNames } from "../types";
import { randomInt } from "crypto";

export interface ISendVerificationCodeCommand extends ICommand<
  IVerificationCodeSentEvent,
  {
    email: string;
  }
> { }

export const { action: sendVerificationCode, handler: VerificationCodeSentHandler } = defineCommand<ISendVerificationCodeCommand, IVerificationCodeSentEvent>({
  name: EventNames.VerificationCodeSent,
  aggregateType: AggregateType,
}).transform((command) => {
  const LifeInMinutes = 10;

  const code = randomInt(0, 1000000)
    .toString()
    .padStart(6, "0");

  const expiresAt = new Date(Date.now() + LifeInMinutes * 60 * 1000); // 10 minutes

  return {
    ...command,
    payloads: {
      email: command.payloads.email,
      code,
      expiresAt,
    },
  };
});
