"use server";

import { revalidatePath } from "next/cache";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { createEmployee } from "@/services/HR/commands/CreateEmployee";
import { EmployeeStatus, PayCyclesType, EmploymentType } from "@/services/HR/projections/EmployeeProfiles/schema";
import { GenderType, MaritalStatus } from "@/services/HR/projections/PersonalProfiles/schema";
import { service } from "@/services/service";

type CreateEmployeeResult = {
  success: true;
  data: {
    _id: string;
  };
} | {
  success: false;
};

export type CreateEmployeeParams = {
  // General
  name: string;
  email?: string;
  mobile?: string;

  // Work
  status: EmployeeStatus;
  position?: string;
  departmentID?: string;
  managerID?: string;

  // Compensation
  compensation?: {
    type: EmploymentType;
    rate: number;
    cycle: PayCyclesType;
    contractStart: Date;
    contractEnd?: Date;
  };
  leaveAllowances?: {
    annualLeaveAllowance: number;
    sickLeaveAllowance: number;
  };

  // Personal
  firstname?: string;
  lastname?: string;
  birthdate?: Date;
  gender?: GenderType;
  marital?: MaritalStatus;
  nationality?: string;
  citizenID?: string;
  passport?: string;
  personalEmail?: string;
  personalMobile?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  };
};

export const createEmployeeAction = async (params: CreateEmployeeParams): Promise<CreateEmployeeResult> => {
  const {
    name,
    email,
    mobile,
    status,
    position,
    departmentID,
    managerID,
    compensation,
    leaveAllowances,
    firstname,
    lastname,
    birthdate,
    gender,
    marital,
    nationality,
    citizenID,
    passport,
    personalEmail,
    personalMobile,
    address,
  } = params;

  const _createdBy = await resolveIdentityID();
  const _version = 0;
  const command = createEmployee({
    payloads: {
      name,
      email: email ?? null,
      mobile: mobile ?? null,
      status,
      position: position ?? null,
      departmentID: departmentID ?? null,
      managerID: managerID ?? null,
      compensation: compensation ?? null,
      leaveAllowances: leaveAllowances ?? null,
      firstname: firstname ?? null,
      lastname: lastname ?? null,
      birthdate: birthdate ?? null,
      gender: gender ?? null,
      marital: marital ?? null,
      nationality: nationality ?? null,
      citizenID: citizenID ?? null,
      passport: passport ?? null,
      personalEmail: personalEmail ?? null,
      personalMobile: personalMobile ?? null,
      address: address ?? null,
    },
    _createdBy,
    _version,
  });

  const event = await service.dispatch(command);

  // Refresh the employees list so the new hire appears on navigation back.
  revalidatePath("/hr/employees");

  return {
    success: true,
    data: {
      _id: event.aggregateID,
    },
  };
};
