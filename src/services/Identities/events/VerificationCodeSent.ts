// src/services/Identities/events/IdentityInitiated.ts

import { IEvent } from "atomservices";

export interface IVerificationCodeSentEvent extends IEvent<{
  email: string;
  referenceCode: string;
  verificationCode: string;
  expiresAt: Date;
}> { }
