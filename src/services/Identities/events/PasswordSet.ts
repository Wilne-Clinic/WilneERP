// src/services/

import { IEvent } from "atomservices";

export interface IPasswordSetEvent extends IEvent<{
  salt: string;
  hashed: string;
}> { }
