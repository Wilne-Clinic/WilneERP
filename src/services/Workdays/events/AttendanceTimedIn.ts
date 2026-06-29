// src/services/Workdays/events/TimedIn.ts

import { IEvent } from "atomservices";
import { WorkdayStatus } from "../projections/EmployeeWorkdays/schema";

export interface IAttendanceTimedInEvent extends IEvent<{
  employeeName: string;
  department: string;
  status: WorkdayStatus;
  timedInAt: Date;
  deviceInfo?: string;
}> { }
