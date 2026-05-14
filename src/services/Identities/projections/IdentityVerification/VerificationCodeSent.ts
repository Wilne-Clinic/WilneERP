// src/services

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IVerificationCodeSentEvent } from "../../events/VerificationCodeSent";
import { IIdentityVerification, StateType } from "./schema";

export const VerificationCodeSentProjection: IProjection<IVerificationCodeSentEvent> = {
  name: EventNames.VerificationCodeSent,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    const verification: IIdentityVerification = {
      _id: event.aggregateID,
      email: event.payloads.email,
      referenceCode: event.payloads.referenceCode,
      verificationCode: event.payloads.verificationCode,
      expiresAt: event.payloads.expiresAt,
      _version: event._version,
      _createdAt: event._createdAt,
      _createdBy: event._createdBy,
      _updatedAt: event._createdAt,
      _updatedBy: event._createdBy,
    };

    await StateStore.replaceOne(
      { _id: event.aggregateID },
      verification,
      { upsert: true },
    );
  },
};
