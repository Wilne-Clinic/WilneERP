// src/services/Workdays/projections/EmployeeWorkdays/AttendanceTimedIn.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceTimedInEvent } from "../../events/AttendanceTimedIn";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeWorkday, StateType } from "./schema";

export const AttendanceTimedInProjection: IProjection<IAttendanceTimedInEvent> = {
  name: EventNames.AttendanceTimedIn,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IEmployeeWorkday>(StateType);

    await StateStore.updateOne({
      _id: event.aggregateID,
      $or: [
        { _version: { $exists: false } },
        { _version: { $lt: event._version } }
      ]
    }, {
      $set: {
        employeeName: event.payloads.employeeName,
        departmentID: event.payloads.departmentID,
        status: "OnDuty",
        isLate: event.payloads.isLate,
        timedIn: event.payloads.timedInAt,
        timedOut: undefined,

        _version: event._version,
        _updatedAt: event._createdAt,
        _updatedBy: event._createdBy,
      },
      $setOnInsert: {
        _id: event.aggregateID,
        _createdAt: event._createdAt,
        _createdBy: event._createdBy,
      },
    }, {
      upsert: true
    });
  },
};
