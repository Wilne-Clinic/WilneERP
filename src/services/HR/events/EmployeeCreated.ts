// src/services/HR/events/EmployeeCreated.ts

import { IEvent } from "atomservices";
import { GenderType, MaritalStatus } from "../projections/PersonalProfiles/schema";

export interface IEmployeeCreatedEvent extends IEvent<{
  name: string;
  firstname: string | null;
  lastname: string | null;
  birthdate: Date | null;
  gender: GenderType | null;
  marital: MaritalStatus | null;

  nationality: string | null;
  citizenID: string | null;
  passport: string | null;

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
  supervisorID: string | null;
}> { }
