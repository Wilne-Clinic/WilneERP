// src/services/HR/projections/EmployeeProfiles/EmployeeProfileCreated.ts

import { IProjection } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeProfileCreatedEvent } from "../../events/EmployeeProfileCreated";
import { StateType } from "./schema";

export const EmployeeProfileCreatedProjection: IProjection<IEmployeeProfileCreatedEvent> = {
  name: EventNames.EmployeeProfileCreated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          officialID: event.payloads.officialID,
          officialDocumentType: event.payloads.officialDocumentType,
          officialDocumentExpiry: event.payloads.officialDocumentExpiry,

          fName: event.payloads.fName,
          lName: event.payloads.lName,
          name: event.payloads.name,
          birthdate: event.payloads.birthdate,
          gender: event.payloads.gender,

          email: event.payloads.email,
          mobile: event.payloads.mobile,
          address: event.payloads.address ? {
            street: event.payloads.address.street,
            city: event.payloads.address.city,
            state: event.payloads.address.state,
            postal: event.payloads.address.postal,
            country: event.payloads.address.country,
          } : null,

          departmentID: event.payloads.departmentID,
          position: event.payloads.position,
          supervisorID: event.payloads.supervisorID,
          joinedAt: event.payloads.joinedAt,

          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          status: "PROBATION",
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        }
      },
      { upsert: true }
    );
  },
}
