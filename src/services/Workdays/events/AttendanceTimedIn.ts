// src/services/Workdays/events/AttendanceTimedIn.ts

import { IEvent } from "atomservices";

export interface IAttendanceTimedInEvent extends IEvent<{
  employeeName: string;
  departmentID: string | null;
  timedInAt: Date;
  timezone: number;
  isLate: boolean;
  deviceInfo?: string;
}> { }
