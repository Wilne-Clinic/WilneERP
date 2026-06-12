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
          name: event.payloads.name,
          email: event.payloads.email,
          mobile: event.payloads.mobile,
          status: event.payloads.status,

          position: event.payloads.position,
          departmentID: event.payloads.departmentID,
          managerID: event.payloads.managerID,
          joiningDate: event.payloads.joiningDate,
          compensation: event.payloads.compensation,
          leaveAllowances: event.payloads.leaveAllowances,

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
