// src/services/Users/events/VerificationCodeSent.ts

import { IEvent } from "atomservices";

export interface IVerificationCodeSentEvent extends IEvent<{
  email: string;
  code: string;
  expiresAt: Date;
}> { }
