// src/services/Workdays/events/AttendanceTimedIn.ts

import { IEvent } from "atomservices";

export interface IAttendanceTimedInEvent extends IEvent<{
  employeeName: string;
  departmentID: string | null;
  timedInAt: Date;
  isLate: boolean;
  deviceInfo?: string;
}> { }
