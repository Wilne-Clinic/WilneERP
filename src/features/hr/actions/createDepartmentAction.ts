"use server";

import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { createDepartment } from "@/services/HR/commands/CreateDepartment";

type CreateDepartmentResult = {
  success: true;
  _id: string;
} | {
  success: false;
};

export type CreateDepartmentParams = {
  name: string;
  managerID?: string;
  description?: string;
};

export const createDepartmentAction = async (params: CreateDepartmentParams): Promise<CreateDepartmentResult> => {
  const { name, managerID, description } = params;

  const _createdBy = await resolveIdentityID();
  const _version = 0;
  const command = createDepartment({
    payloads: {
      name,
      managerID: managerID || null,
      description: description || null,
    },
    _createdBy,
    _version,
  });

  console.log(command);

  return {
    success: false,
  };
};
