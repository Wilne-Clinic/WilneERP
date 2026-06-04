// src/services/HR/events/EmployeeCreated.ts

import { IEvent } from "atomservices";
import { GenderType, OfficialDocumentType } from "../projections/PersonalProfiles/schema";

export interface IEmployeeCreatedEvent extends IEvent<{
  officialDocumentID: string;
  officialDocumentType: OfficialDocumentType;
  officialDocumentExpiry: Date;

  firstname: string;
  lastname: string;
  name: string;
  birthdate: Date;
  gender: GenderType;

  email: string;
  mobile: string;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | undefined;

  departmentID: string | undefined;
  position: string | undefined;
  joiningDate: Date | undefined;
}> { }
