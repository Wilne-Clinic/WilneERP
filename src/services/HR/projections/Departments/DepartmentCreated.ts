// src/services/HR/projections/Departments/DepartmentCreated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IDepartmentCreatedEvent } from "../../events/DepartmentCreated";
import { AggregateType, EventNames } from "../../types";
import { StateType } from "./schema";

export const DepartmentCreatedProjection: IProjection<IDepartmentCreatedEvent> = {
  name: EventNames.DepartmentCreated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          name: event.payloads.name,
          managerID: event.payloads.managerID,
          description: event.payloads.description,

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
