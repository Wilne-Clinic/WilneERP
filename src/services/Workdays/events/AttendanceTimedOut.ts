// src/services/Workdays/events/AttendanceTimedOut.ts

import { IEvent } from "atomservices";

export interface IAttendanceTimedOutEvent extends IEvent<{
  timedOutAt: Date;
}> { }
