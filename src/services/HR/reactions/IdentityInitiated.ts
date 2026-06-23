// src/services/HR/reactions/IdentityInitiated.ts

import { IReaction } from "atomservices";
import { IIdentityInitiatedEvent } from "@/services/Identities/events/IdentityInitiated";
import { AggregateType } from "@/services/Identities/types";
import { EventNames } from "@/services/Identities/types";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { StateType, IEmployeeProfile } from "../projections/EmployeeProfiles/schema";

export interface IIdentityInitiatedReaction extends IReaction<IIdentityInitiatedEvent> { }

export const onIdentityInitiatedReaction: IIdentityInitiatedReaction = {
  aggregateType: AggregateType,
  name: EventNames.IdentityInitiated,
  on: async (event) => {
    const StateStore = await connectStateStore<IEmployeeProfile>(StateType);

    await StateStore.updateOne(
      { _id: event.payloads.employeeID },
      {
        $set: {
          identityID: event.aggregateID,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          _id: event.payloads.employeeID,
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        },
      },
      { upsert: true, }
    );
  },
}
