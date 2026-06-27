// src/services/Workdays/events/TimedIn.ts

import { IEvent } from "atomservices";

export interface IAttendanceTimedInEvent extends IEvent<{
  employeeName: string;
  department: string;
  timedInAt: Date;
  deviceInfo?: string;
}> { }
