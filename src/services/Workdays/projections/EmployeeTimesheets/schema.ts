// src/services/Workdays/projections/EmployeeTimesheets/schema.ts

export const StateType = "EmployeeTimesheets";

export interface IEmployeeTimesheet {
  _id: string; // `${employeeID}:${date}`
  employeeID: string;
  employeeName: string;
  departmentID: string | null;
  date: string; // local YYYY-MM-DD, per employee timezone
  isLate: boolean;

  timedIn: Date;
  timedOut?: Date;
  msIntervals: number[];

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
