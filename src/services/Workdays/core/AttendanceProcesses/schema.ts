// src/services/Workdays/core/AttendanceProcesses/schema.ts

export const StateType = "AttendanceProcesses";

export const LifetimeSeconds = 5 * 60;

export interface IAttendanceProcesses {
  _id: string;
  employeeID: string;
  name: string;
  verifyCode: string;
  failedAttempts: number;
  expiresAt: Date;
}
