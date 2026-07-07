// src/services/Workdays/commands/AttendanceTimeOut.ts

import { defineCommand, ICommand, } from "atomservices";
import { IAttendanceTimedOutEvent } from "../events/AttendanceTimedOut";
import { AggregateType, EventNames } from "../types";

export interface IAttendanceTimeOutCommand extends ICommand<IAttendanceTimedOutEvent> { }

export const { action: attendanceTimeOut, handler: AttendanceTimedOutHandler } = defineCommand<IAttendanceTimeOutCommand, IAttendanceTimedOutEvent>({
  name: EventNames.AttendanceTimedOut,
  aggregateType: AggregateType,
}).transform((command) => ({
  ...command
}));
