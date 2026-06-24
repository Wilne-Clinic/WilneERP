// src/services/Workdays/core/AttendanceProcesses/schema.ts

export const StateType = "AttendanceProcesses";

export interface IAttendanceProcesses {
  _id: string;
  employeeID: string;
  expiresAt: Date;
}
