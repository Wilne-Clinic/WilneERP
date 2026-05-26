// src/services/HR/events/EmployeeProfileCreated.ts

import { IEvent } from "atomservices";

export interface IEmployeeProfileCreatedEvent extends IEvent<{
  employeeID: string;
  fName: string;
  lName: string;
  name: string;
  email: string;
  mobile: string;
  officialID: string;
  joinedAt: Date;
}> { }
