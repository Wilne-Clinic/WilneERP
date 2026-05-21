// src/services/Identities/events/IdentityVerified.ts

import { IEvent } from "atomservices";

export interface IIdentityVerifiedEvent extends IEvent<{
  via: "email" | "mobile";
  value: string
}> { }
