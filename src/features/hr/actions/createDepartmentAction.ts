"use server";

import { ActionWithResult } from "@/features/ActionResult";
import { createDepartment } from "@/services/HR/commands/CreateDepartment";
import { currentUserID, service } from "@/services/service";

export type CreateDepartmentParams = {
  name: string;
  headID?: string;
  asstHeadID?: string;
};

export type CreateDepartmentData = {
  _id: string;
};

export const createDepartmentAction = async (params: CreateDepartmentParams): Promise<ActionWithResult<CreateDepartmentData>> => {
  const { name, headID, asstHeadID } = params;

  try {
    const _createdBy = await currentUserID();
    const _version = 0;
    const command = createDepartment({
      payloads: {
        name,
        headID: headID || null,
        asstHeadID: asstHeadID || null,
      },
      _createdBy,
      _version,
    });

    await service.dispatch(command);

    return {
      success: true,
      data: {
        _id: command.aggregateID,
      },
    };
  } catch (error) {
    console.error("[createDepartmentAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not create the department. Please try again.",
      },
    };
  }
};
