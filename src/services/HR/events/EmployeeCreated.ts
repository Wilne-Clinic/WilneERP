// src/services/HR/events/EmployeeCreated.ts

import { IEvent } from "atomservices";
import { GenderType, MaritalStatus } from "../projections/PersonalProfiles/schema";
import { EmployeeStatus, EmploymentType, PayCyclesType } from "../projections/EmployeeProfiles/schema";

export interface IEmployeeCreatedEvent extends IEvent<{
  name: string;
  email: string | null;
  mobile: string | null;
  status: EmployeeStatus;

  position: string | null;
  departmentID: string | null;
  managerID: string | null;

  compensation: {
    type: EmploymentType;
    rate: number;
    cycle: PayCyclesType;
    contractStart: Date;
    contractEnd?: Date;
  } | null;

  leaveAllowances: {
    annualLeaveAllowance: number;
    sickLeaveAllowance: number;
  } | null;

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
