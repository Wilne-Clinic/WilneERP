// src/services/Workdays/events/TimedIn.ts

import { IEvent } from "atomservices";
import { WorkdayStatus } from "../projections/EmployeeWorkdays/schema";

export interface IAttendanceTimedInEvent extends IEvent<{
  employeeName: string;
  departmentID: string | null;
  timedInAt: Date;
  isLate: boolean;
  deviceInfo?: string;
}> { }
