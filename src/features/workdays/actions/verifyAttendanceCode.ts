"use server";

import { verifyCode } from "@/services/Workdays/core/AttendanceProcesses/verifyCode";

export type VerifyAttendanceCodeParams = {
  processID: string;
  code: string;
};

export type VerifyAttendanceCodeResult = {
  success: true;
} | {
  success: false;
  reason?: "invalid" | "expired";
};

export const verifyAttendanceCodeAction = async ({
  code,
  processID,
}: VerifyAttendanceCodeParams): Promise<VerifyAttendanceCodeResult> => {
  try {
    const verifiedResult = await verifyCode({
      code,
      processID,
    });

    if (verifiedResult.success) {
      return { success: true };
    } else {
      if (verifiedResult.attempts < 0) {
        return { success: false, reason: "expired" };
      }

      return { success: false, reason: "invalid" };
    }
  } catch (error) {
    console.error("[v0] verifyAttendanceCode failed:", error);
    return { success: false };
  }
};
