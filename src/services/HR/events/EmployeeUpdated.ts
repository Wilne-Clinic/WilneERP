// src/services/HR/events/EmployeeUpdated.ts

import { IEvent } from "atomservices";
import { GenderType, MaritalStatus } from "../projections/PersonalProfiles/schema";
import { DayOfWeek, EmployeeStatus, ICompensation, WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";

export interface IEmployeeUpdatedEvent extends IEvent<{
  name: string;
  email: string | null;
  mobile: string | null;
  status: EmployeeStatus;

  position: string | null;
  departmentID: string | null;
  managerID: string | null;
  timezone: string;
  officeHours: Partial<Record<DayOfWeek, WorkingHours>> | null;

  compensation: ICompensation | null;

  firstname: string | null;
  lastname: string | null;
  birthdate: Date | null;
  gender: GenderType | null;
  marital: MaritalStatus | null;

  nationality: string | null;
  citizenID: string | null;
  passport: string | null;

  personalEmail: string | null;
  personalMobile: string | null;
  address: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  } | null;
}> { }
