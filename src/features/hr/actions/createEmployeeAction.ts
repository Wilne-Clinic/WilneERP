"use server";

import { revalidatePath } from "next/cache";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { createEmployee } from "@/services/HR/commands/CreateEmployee";
import { GenderType, MaritalStatus } from "@/services/HR/projections/PersonalProfiles/schema";
import { service } from "@/services/service";

type CreateEmployeeResult = {
  success: true;
  _id: string;
} | {
  success: false;
};

export type CreateEmployeeParams = {
  // Required
  name: string;
  email: string;
  // Optional
  firstname?: string;
  lastname?: string;
  birthdate?: Date;
  gender?: GenderType;
  marital?: MaritalStatus;
  nationality?: string;
  citizenID?: string;
  passport?: string;
  mobile?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  };
  departmentID?: string;
  position?: string;
  joiningDate?: Date;
  supervisorID?: string;
};

export const createEmployeeAction = async (params: CreateEmployeeParams): Promise<CreateEmployeeResult> => {
  const {
    name,
    email,
    firstname,
    lastname,
    birthdate,
    gender,
    marital,
    nationality,
    citizenID,
    passport,
    mobile,
    address,
    departmentID,
    position,
    joiningDate,
    supervisorID,
  } = params;

  const _createdBy = await resolveIdentityID();
  const _version = 0;
  const command = createEmployee({
    payloads: {
      name,
      email,
      firstname: firstname ?? null,
      lastname: lastname ?? null,
      birthdate: birthdate ?? null,
      gender: gender ?? null,
      marital: marital ?? null,
      nationality: nationality ?? null,
      citizenID: citizenID ?? null,
      passport: passport ?? null,
      mobile: mobile ?? null,
      address: address ?? null,
      departmentID: departmentID ?? null,
      position: position ?? null,
      joiningDate: joiningDate ?? null,
      supervisorID: supervisorID ?? null,
    },
    _createdBy,
    _version,
  });

  const event = await service.dispatch(command);

  // Refresh the employees list so the new hire appears on navigation back.
  revalidatePath("/hr/employees");

  return {
    success: true,
    _id: event.aggregateID,
  };
};
