"use server";

import { createDepartment } from "@/services/HR/commands/CreateDepartment";
import { currentUserID, service } from "@/services/service";

type CreateDepartmentResult = {
  success: true;
  _id: string;
} | {
  success: false;
};

export type CreateDepartmentParams = {
  name: string;
  headID?: string;
};

export const createDepartmentAction = async (params: CreateDepartmentParams): Promise<CreateDepartmentResult> => {
  const { name, headID } = params;

  const _createdBy = await currentUserID();
  const _version = 0;
  const command = createDepartment({
    payloads: {
      name,
      headID: headID || null,
    },
    _createdBy,
    _version,
  });

  await service.dispatch(command);

  return {
    success: true,
    _id: command.aggregateID,
  };
};
