"use server";

import { ActionWithResult } from "@/features/ActionResult";
import { requestCode } from "@/services/Workdays/core/AttendanceActivities/requestCode";

export type RequestVerifyCodeParams = {
  activityID: string;
};

export type RequestVerifyCodeData = {
  activityID: string;
  code: string;
  name: string;
  expiresAt: number;
};

export const requestVerifyCodeAction = async ({
  activityID,
}: RequestVerifyCodeParams): Promise<ActionWithResult<RequestVerifyCodeData>> => {
  try {
    const result = await requestCode({ activityID });

    if (!result) {
      return {
        success: false,
        error: {
          code: "NOT_FOUND",
          message: "Invalid or expired Activity ID. Please try again.",
        },
      };
    }

    return {
      success: true,
      data: {
        activityID,
        code: result.code,
        name: result.name,
        expiresAt: result.expiresAt.getTime(),
      },
    };
  } catch (error) {
    console.error("[v0] requestVerifyCode failed:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not verify the Activity ID. Please try again.",
      },
    };
  }
};
