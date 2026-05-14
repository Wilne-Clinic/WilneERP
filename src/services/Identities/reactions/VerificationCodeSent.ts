// src/services/Users/reactions/VerificationCodeSent.ts

import { IReaction } from "atomservices";
import { IVerificationCodeSentEvent } from "../events/VerificationCodeSent";
import { AggregateType, EventNames } from "../types";

export const onVerificationCodeSent: IReaction<IVerificationCodeSentEvent> = {
  aggregateType: AggregateType,
  name: EventNames.VerificationCodeSent,
  on: async (event) => {
    const {
      email,
      referenceCode,
      verificationCode,
    } = event.payloads;

    console.log(email);
  },
};
