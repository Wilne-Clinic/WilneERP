// src/services/Workdays/projections/EmployeeTimesheets/AttendanceTimedOut.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceTimedOutEvent } from "../../events/AttendanceTimedOut";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeTimesheet, StateType } from "./schema";

export const TimesheetAttendanceTimedOutProjection: IProjection<IAttendanceTimedOutEvent> = {
  name: EventNames.AttendanceTimedOut,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IEmployeeTimesheet>(StateType);

    // Attribute the whole shift to the day it started: find the still-open
    // entry for this employee (the one the matching time-in created) rather
    // than recomputing a day bucket from timedOutAt, which could land on a
    // different day if the shift crosses midnight.
    await StateStore.updateOne({
      employeeID: event.aggregateID,
      timedOut: { $exists: false },
      $or: [
        { _version: { $exists: false } },
        { _version: { $lt: event._version } }
      ]
    }, {
      $set: {
        timedOut: event.payloads.timedOutAt,

        _version: event._version,
        _updatedAt: event._createdAt,
        _updatedBy: event._createdBy,
      },
    });
  },
};
