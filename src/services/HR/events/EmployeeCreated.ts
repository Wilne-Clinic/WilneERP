// src/services/HR/events/EmployeeCreated.ts

import { IEvent } from "atomservices";
import { GenderType, OfficialDocumentType } from "../projections/PersonalProfiles/schema";

export interface IEmployeeCreatedEvent extends IEvent<{
  officialDocumentID: string;
  officialDocumentType: OfficialDocumentType;
  officialDocumentExpiry: Date;

  accessEmail: string;
  firstname: string;
  lastname: string | null;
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
  } | null;

  departmentID: string | null;
  position: string | null;
  joiningDate: Date | null;
}> { }
