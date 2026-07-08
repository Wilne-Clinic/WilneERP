// src/features/workdays/actions/attendanceTimeOut.ts
"use server";

import { revalidatePath } from "next/cache";
import { ActionResult } from "@/features/ActionResult";
import { resolveUser } from "@/lib/identities/resolveUser";
import { service } from "@/services/service";
import { attendanceTimeOut } from "@/services/Workdays/commands/AttendanceTimeOut";
import { getByID as getWorkdayByID } from "@/services/Workdays/projections/EmployeeWorkdays/qr/getByID";

export const attendanceTimeOutAction = async (): Promise<ActionResult> => {
  try {
    const user = await resolveUser();
    if (!user) {
      return {
        success: false,
        error: {
          code: "UNAUTHENTICATED",
          message: "Your session has expired. Please sign in again.",
        },
      };
    }

    const workday = await getWorkdayByID({ _id: user.employeeID });

    if (workday?.status !== "OnDuty") {
      return {
        success: false,
        error: {
          code: "NOT_ON_DUTY",
          message: "You're not currently clocked in.",
        },
      };
    }

    const { _version } = await service.getVersion(user.employeeID);

    const command = attendanceTimeOut({
      aggregateID: user.employeeID,
      _createdBy: user.employeeID,
      payloads: {
        timedOutAt: new Date(),
      },
      _version: _version + 1,
    });

    await service.dispatch(command);

    revalidatePath("/workdays/attendances/me");

    return { success: true };
  } catch (error) {
    console.error("[attendanceTimeOutAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not record your clock-out. Please try again.",
      },
    };
  }
};
