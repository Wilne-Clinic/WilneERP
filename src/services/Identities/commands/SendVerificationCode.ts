// src/services/Identities/commands/SendVerificationCode.ts

import { randomInt } from "crypto";
import { defineCommand, ICommand, } from "atomservices";
import { IVerificationCodeSentEvent } from "../events/VerificationCodeSent";
import { AggregateType, EventNames } from "../types";

export interface ISendVerificationCodeCommand extends ICommand<
  IVerificationCodeSentEvent,
  {
    email: string;
  }
> { }

const randomReferenceCode = (length: number = 10): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_";
  let result = "";

  for (let i = 0; i < length; i++) {
    result += chars.charAt(randomInt(0, chars.length));
  }

  return result;
};

const randomVerificationCode = (): string => randomInt(0, 1000000).toString().padStart(6, "0");

export const { action: sendVerificationCode, handler: VerificationCodeSentHandler } = defineCommand<ISendVerificationCodeCommand, IVerificationCodeSentEvent>({
  name: EventNames.VerificationCodeSent,
  aggregateType: AggregateType,
}).transform((command) => {
  const LifeInMinutes = 10;

  const email = command.payloads.email;
  const referenceCode = randomReferenceCode();
  const verificationCode = randomVerificationCode();
  const expiresAt = new Date(Date.now() + LifeInMinutes * 60 * 1000);

  return {
    ...command,
    payloads: {
      email,
      referenceCode,
      verificationCode,
      expiresAt,
    },
  };
});
