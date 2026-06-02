// src/services/HR/events/EmployeeProfileCreated.ts

import { IEvent } from "atomservices";
import { GenderType, OfficialDocumentType } from "../projections/EmployeeProfiles/schema";

export interface IEmployeeProfileCreatedEvent extends IEvent<{
  officialDocumentID: string;
  officialDocumentType: OfficialDocumentType;
  officialDocumentExpiry: Date;

  firstname: string;
  lastname: string | null;
  name: string;
  birthdate: Date;
  gender: GenderType;

  email: string;
  mobile: string | null;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | null;

  departmentID: string | null;
  position: string | null;
  joiningDate: Date | null;
}> { }
