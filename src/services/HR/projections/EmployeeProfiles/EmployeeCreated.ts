// src/services/HR/projections/EmployeeProfiles/EmployeeCreated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeCreatedEvent } from "../../events/EmployeeCreated";
import { AggregateType, EventNames } from "../../types";
import { StateType } from "./schema";

export const EmployeeProfileCreatedProjection: IProjection<IEmployeeCreatedEvent> = {
  name: EventNames.EmployeeCreated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          officialDocumentID: event.payloads.officialDocumentID,
          officialDocumentType: event.payloads.officialDocumentType,
          officialDocumentExpiry: event.payloads.officialDocumentExpiry,

          firstname: event.payloads.firstname,
          lastname: event.payloads.lastname,
          name: event.payloads.name,
          birthdate: event.payloads.birthdate,
          gender: event.payloads.gender,

          email: event.payloads.email,
          mobile: event.payloads.mobile,
          address: event.payloads.address,

          departmentID: event.payloads.departmentID,
          position: event.payloads.position,
          joiningDate: event.payloads.joiningDate,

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
