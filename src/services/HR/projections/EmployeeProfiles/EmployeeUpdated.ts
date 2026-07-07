// src/services/HR/projections/EmployeeProfiles/EmployeeUpdated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeUpdatedEvent } from "../../events/EmployeeUpdated";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeProfile, StateType } from "./schema";

export const EmployeeProfileUpdatedProjection: IProjection<IEmployeeUpdatedEvent> = {
  name: EventNames.EmployeeUpdated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IEmployeeProfile>(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          name: event.payloads.name,
          email: event.payloads.email,
          mobile: event.payloads.mobile,
          status: event.payloads.status,

          position: event.payloads.position,
          departmentID: event.payloads.departmentID,
          managerID: event.payloads.managerID,
          timezone: event.payloads.timezone,
          officeHours: event.payloads.officeHours,

          compensation: event.payloads.compensation,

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
