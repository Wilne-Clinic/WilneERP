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
          departmentID: event.payloads.departmentID,
          position: event.payloads.position,
          joiningDate: event.payloads.joiningDate,
          supervisorID: event.payloads.supervisorID,
          
          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          _id: event.aggregateID,
          status: "DRAFT",
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        },
      },
      { upsert: true }
    );
  },
};
