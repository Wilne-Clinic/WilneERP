"use server";

import { ActionWithResult } from "@/features/ActionResult";
import { resolveUser } from "@/lib/identities/resolveUser";
import { requestActivity } from "@/services/Workdays/core/AttendanceActivities/requestActivity";

export type RequestAttendanceActivityData = {
  activityID: string;
  expiresAt: number;
};

export const requestActivityAction = async (): Promise<ActionWithResult<RequestAttendanceActivityData>> => {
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
    const activity = await requestActivity({
      employeeID: user.employeeID,
      name: user.name,
    });

    return {
      success: true,
      data: {
        activityID: activity._id,
        expiresAt: activity.expiresAt.getTime(),
      },
    };
  } catch (error) {
    console.error("[requestActivityAction] error: ", error);
    return {
      success: false,
      error: {
        code: "DATA_REQUEST_FAILED",
        message: "An unknown error occurred while requesting the attendance activity. Please try again.",
      },
    };
  }
};
