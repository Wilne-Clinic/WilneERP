// src/services/HR/events/EmployeeProfileCreated.ts

import { IEvent } from "atomservices";

export interface IEmployeeProfileCreatedEvent extends IEvent<{
  officialID: string;
  officialDocumentType: string;
  officialDocumentExpiry: Date;

  fName: string;
  lName: string | null;
  name: string;
  birthdate: Date;
  gender: string;

  email: string;
  mobile: string | null;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | null;

  departmentID: string;
  position: string;
  supervisorID: string | null;
  joinedAt: Date;
}> { }
