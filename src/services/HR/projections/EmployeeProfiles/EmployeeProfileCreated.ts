// src/services/HR/events/EmployeeProfileCreated.ts

import { IEvent } from "atomservices";

export interface IEmployeeProfileCreatedEvent extends IEvent<{
  employeeID: string;
  fName: string;
  lName: string;
  email: string;
  mobile: string;
  department: string;
  position: string;
  salary: number;
  status: "ACTIVE" | "PROBATION" | "SUSPENDED" | "TERMINATED";
  joinedAt: Date;
}> { }
