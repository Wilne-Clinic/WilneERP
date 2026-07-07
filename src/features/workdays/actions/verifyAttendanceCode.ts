"use server";

import { ActionWithResult } from "@/features/ActionResult";
import { verifyCode } from "@/services/Workdays/core/AttendanceActivities/verifyCode";

export type VerifyAttendanceCodeParams = {
  activityID: string;
  code: string;
};

export type VerifyAttendanceCodeData = {
  activityID: string;
};

export const verifyAttendanceCodeAction = async ({
  activityID,
  code,
}: VerifyAttendanceCodeParams): Promise<ActionWithResult<VerifyAttendanceCodeData>> => {
  try {
    const verifiedResult = await verifyCode({ activityID, code });

    if (verifiedResult.success) {
      return {
        success: true,
        data: { activityID },
      };
    }

    if (verifiedResult.attempts < 0) {
      return {
        success: false,
        error: {
          code: "EXPIRED",
          message: "This code has expired. Please start again.",
        },
      };
    }

    return {
      success: false,
      error: {
        code: "INVALID_CODE",
        message: "Incorrect code. Please try again.",
      },
    };
  } catch (error) {
    console.error("[verifyAttendanceCodeAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not verify the code. Please try again.",
      },
    };
  }
};
