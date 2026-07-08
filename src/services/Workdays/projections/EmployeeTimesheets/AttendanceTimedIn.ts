// src/services/Workdays/projections/EmployeeTimesheets/AttendanceTimedIn.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { toLocalDate, toUTCDateString } from "@/lib/dt";
import { IAttendanceTimedInEvent } from "../../events/AttendanceTimedIn";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeTimesheet, StateType } from "./schema";

export const TimesheetAttendanceTimedInProjection: IProjection<IAttendanceTimedInEvent> = {
  name: EventNames.AttendanceTimedIn,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IEmployeeTimesheet>(StateType);

    const date = toUTCDateString(toLocalDate(event.payloads.timedInAt, event.payloads.timezone));
    const _id = `${event.aggregateID}:${date}`;

    await StateStore.updateOne({
      _id,
      $or: [
        { _version: { $exists: false } },
        { _version: { $lt: event._version } }
      ]
    }, {
      $set: {
        employeeID: event.aggregateID,
        employeeName: event.payloads.employeeName,
        departmentID: event.payloads.departmentID,
        date,
        isLate: event.payloads.isLate,
        timedIn: event.payloads.timedInAt,
        msIntervals: [],

        _version: event._version,
        _updatedAt: event._createdAt,
        _updatedBy: event._createdBy,
      },
      $setOnInsert: {
        _id,
        _createdAt: event._createdAt,
        _createdBy: event._createdBy,
      },
    }, {
      upsert: true,
    });
  },
};
