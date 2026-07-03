"use server";

import { ActionResult } from "@/features/ActionResult";
import { verifyCode } from "@/services/Workdays/core/AttendanceProcesses/verifyCode";

export type VerifyAttendanceCodeParams = {
  processID: string;
  code: string;
};

export const verifyAttendanceCodeAction = async ({
  code,
  processID,
}: VerifyAttendanceCodeParams): Promise<ActionResult> => {
  try {
    const verifiedResult = await verifyCode({
      code,
      processID,
    });

    if (verifiedResult.success) {
      return { success: true };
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
        code: "VALIDATION",
        message: "Incorrect code. Please try again.",
      },
    };
  } catch (error) {
    console.error("[v0] verifyAttendanceCode failed:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not verify the code. Please try again.",
      },
    };
  }
};
