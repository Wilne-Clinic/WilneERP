"use server";

import { revalidatePath } from "next/cache";
import { ActionWithResult } from "@/features/ActionResult";
import { updateDepartment } from "@/services/HR/commands/UpdateDepartment";
import { currentUserID, service } from "@/services/service";

export type UpdateDepartmentParams = {
  _id: string;
  name: string;
  headID?: string;
  asstHeadID?: string;
};

export type UpdateDepartmentData = {
  _id: string;
};

export const updateDepartmentAction = async (params: UpdateDepartmentParams): Promise<ActionWithResult<UpdateDepartmentData>> => {
  const { _id, name, headID, asstHeadID } = params;

  try {
    const _createdBy = await currentUserID();

    // Optimistic-concurrency: target the next version of the existing aggregate.
    const { _version } = await service.getVersion(_id);

    const command = updateDepartment({
      aggregateID: _id,
      payloads: {
        name,
        headID: headID || null,
        asstHeadID: asstHeadID || null,
      },
      _createdBy,
      _version: _version + 1,
    });

    await service.dispatch(command);

    // Refresh the list and this detail page so the edits are reflected on navigation.
    revalidatePath("/hr/departments");
    revalidatePath(`/hr/departments/${_id}`);

    return {
      success: true,
      data: {
        _id: command.aggregateID,
      },
    };
  } catch (error) {
    console.error("[updateDepartmentAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not update the department. Please try again.",
      },
    };
  }
};
