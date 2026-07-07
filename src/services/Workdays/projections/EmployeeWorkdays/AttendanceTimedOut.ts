// src/services/Workdays/projections/EmployeeWorkdays/AttendanceTimedOut.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceTimedOutEvent } from "../../events/AttendanceTimedOut";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeWorkday, StateType } from "./schema";

export const AttendanceTimedOutProjection: IProjection<IAttendanceTimedOutEvent> = {
  name: EventNames.AttendanceTimedOut,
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
        status: "Completed",
        timedOut: event.payloads.timedOutAt,

        _version: event._version,
        _updatedAt: event._createdAt,
        _updatedBy: event._createdBy,
      },
    });
  },
};
