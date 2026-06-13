"use server";

import { revalidatePath } from "next/cache";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { updateEmployee } from "@/services/HR/commands/UpdateEmployee";
import { EmployeeStatus, PayCyclesType, EmploymentType } from "@/services/HR/projections/EmployeeProfiles/schema";
import { GenderType, MaritalStatus } from "@/services/HR/projections/PersonalProfiles/schema";
import { service } from "@/services/service";

type UpdateEmployeeResult = {
  success: true;
  data: {
    _id: string;
  };
} | {
  success: false;
};

export type UpdateEmployeeParams = {
  _id: string;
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

export const updateEmployeeAction = async (params: UpdateEmployeeParams): Promise<UpdateEmployeeResult> => {
  const {
    _id,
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

  // Optimistic-concurrency: target the next version of the existing aggregate.
  const { _version } = await service.getVersion(_id);

  const command = updateEmployee({
    aggregateID: _id,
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
    _version: _version + 1,
  });

  const event = await service.dispatch(command);

  // Refresh the list and this detail page so the edits are reflected on navigation.
  revalidatePath("/hr/employees");
  revalidatePath(`/hr/employees/${_id}`);

  return {
    success: true,
    data: {
      _id: event.aggregateID,
    },
  };
};
