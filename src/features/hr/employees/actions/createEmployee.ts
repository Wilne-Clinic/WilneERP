"use server";

import { createEmployeeProfile, ICreateEmployeeProfileCommand } from "@/services/HR/commands/CreateEmployeeProfile";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { service } from "@/services/service";

export type ActionResponse =
  | { success: true; }
  | { success: false; error: string; };

export async function createEmployeeAction(
  params: ICreateEmployeeProfileCommand["payloads"],
): Promise<ActionResponse> {
  const _createdBy = await resolveIdentityID();
  const command = createEmployeeProfile({
    payloads: {
      officialID: params.officialID,
      officialDocumentType: params.officialDocumentType,
      officialDocumentExpiry: params.officialDocumentExpiry,

      fName: params.fName,
      lName: params.lName,
      name: params.name,
      birthdate: params.birthdate,
      gender: params.gender,

      email: params.email,
      mobile: params.mobile,
      address: params.address,

      departmentID: params.departmentID,
      position: params.position,
      supervisorID: params.supervisorID,
      joinedAt: params.joinedAt,
    },
    _createdBy,
    _version: 0,
  });

  const event = await service.dispatch(command);

  return {
    success: true,
  };
}
