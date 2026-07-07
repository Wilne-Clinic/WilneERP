// src/services/HR/projections/PersonalProfiles/PersonalProfileCreated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeUpdatedEvent } from "../../events/EmployeeUpdated";
import { AggregateType, EventNames } from "../../types";
import { IPersonalProfile, StateType } from "./schema";

export const PersonalProfileUpdatedProjection: IProjection<IEmployeeUpdatedEvent> = {
  name: EventNames.EmployeeUpdated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IPersonalProfile>(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          firstname: event.payloads.firstname,
          lastname: event.payloads.lastname,
          birthdate: event.payloads.birthdate,
          gender: event.payloads.gender,
          marital: event.payloads.marital,

          nationality: event.payloads.nationality,
          citizenID: event.payloads.citizenID,
          passport: event.payloads.passport,

          personalEmail: event.payloads.personalEmail,
          personalMobile: event.payloads.personalMobile,
          address: event.payloads.address,

          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          _id: event.aggregateID,
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        },
      },
      { upsert: true }
    );
  },
};
