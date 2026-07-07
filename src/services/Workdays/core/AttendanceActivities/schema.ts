// src/services/Workdays/core/AttendanceProcesses/schema.ts

export const StateType = "_AttendanceActivities";

export const LifetimeSeconds = 5 * 60;

export interface IAttendanceActivities {
  _id: string;
  employeeID: string;
  name: string;
  verifyCode?: string;
  failedAttempts: number;
  expiresAt: Date;
}
