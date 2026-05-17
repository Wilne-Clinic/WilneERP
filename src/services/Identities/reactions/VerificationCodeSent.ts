// src/services/Users/reactions/VerificationCodeSent.ts

import { IReaction } from "atomservices";
import { IVerificationCodeSentEvent } from "../events/VerificationCodeSent";
import { AggregateType, EventNames } from "../types";
import { sendVerificationCodeEmail } from "@/lib/email/sendVerificationCodeEmail";

export const onVerificationCodeSent: IReaction<IVerificationCodeSentEvent> = {
  aggregateType: AggregateType,
  name: EventNames.VerificationCodeSent,
  on: async (event) => {
    const {
      email,
      referenceCode,
      verificationCode,
    } = event.payloads;

    await sendVerificationCodeEmail({
      email,
      code: verificationCode,
      reference: referenceCode,
    });
  },
};
