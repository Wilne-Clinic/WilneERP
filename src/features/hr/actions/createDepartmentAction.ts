"use server";

import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { createDepartment } from "@/services/HR/commands/CreateDepartment";
import { service } from "@/services/service";

type CreateDepartmentResult = {
  success: true;
  _id: string;
} | {
  success: false;
};

export type CreateDepartmentParams = {
  name: string;
  managerID?: string;
};

export const createDepartmentAction = async (params: CreateDepartmentParams): Promise<CreateDepartmentResult> => {
  const { name, managerID } = params;

  const _createdBy = await resolveIdentityID();
  const _version = 0;
  const command = createDepartment({
    payloads: {
      name,
      managerID: managerID || null,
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
