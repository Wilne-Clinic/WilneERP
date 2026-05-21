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

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          email: event.payloads.email,
          referenceCode: event.payloads.referenceCode,
          verificationCode: event.payloads.verificationCode,
          expiresAt: event.payloads.expiresAt,
          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        }
      },
      { upsert: true }
    );
  },
};
