// src/services/Workdays/commands/TimeIn.ts

import { defineCommand, ICommand, } from "atomservices";
import { IAttendanceTimedInEvent } from "../events/AttendanceTimedIn";
import { AggregateType, EventNames } from "../types";

export interface IAttendanceTimeInCommand extends ICommand<IAttendanceTimedInEvent> { }

export const { action: attendanceTimeIn, handler: AttendanceTimedInHandler } = defineCommand<IAttendanceTimeInCommand, IAttendanceTimedInEvent>({
  name: EventNames.AttendanceTimedIn,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command
}));
