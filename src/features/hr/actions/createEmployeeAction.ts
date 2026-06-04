"use server";

import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { createEmployee } from "@/services/HR/commands/CreateEmployee";
import { GenderType, OfficialDocumentType } from "@/services/HR/projections/PersonalProfiles/schema";
import { service } from "@/services/service";

type CreateEmployeeResult = {
  success: true;
  _id: string;
} | {
  success: false;
};

export type CreateEmployeeParams = {
  firstname: string;
  lastname: string;
  name: string;
  gender: GenderType;
  birthdate: Date;
  email: string;
  mobile: string;
  officialDocumentType: OfficialDocumentType;
  officialDocumentID: string;
  officialDocumentExpiry: Date;
  departmentID?: string;
  position?: string;
  joiningDate?: Date;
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
    firstname,
    lastname,
    name,
    gender,
    birthdate,
    email,
    mobile,
    officialDocumentType,
    officialDocumentID,
    officialDocumentExpiry,
    departmentID,
    position,
    joiningDate,
    address,
  } = params;

  const _createdBy = await resolveIdentityID();
  const _version = 0;
  const command = createEmployee({
    payloads: {
      firstname,
      lastname,
      name,
      gender,
      birthdate,
      email,
      mobile,
      officialDocumentType,
      officialDocumentID,
      officialDocumentExpiry,
      departmentID,
      position,
      joiningDate,
      address,
    },
    _createdBy,
    _version,
  });

  const event = await service.dispatch(command);

  return {
    success: true,
    _id: event.aggregateID,
  };
};
