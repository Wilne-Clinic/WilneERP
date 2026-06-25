"use server";

import { requestCode } from "@/services/Workdays/core/AttendanceProcesses/requestCode";

export type RequestVerifyCodeParams = {
  processID: string;
};

export type RequestVerifyCodeResult =
  | {
      success: true;
      code: string;
      name: string;
      expiresAt: number;
    }
  | {
      success: false;
    };

/**
 * Station-device action. Given a 6-digit Process ID entered on the station,
 * resolves the matching attendance process and returns its verification code
 * (plus the requester's name) so the station can display it back to the user.
 *
 * `requestCode` returns null when the process is missing or already expired.
 */
export const requestVerifyCodeAction = async ({
  processID,
}: RequestVerifyCodeParams): Promise<RequestVerifyCodeResult> => {
  try {
    const result = await requestCode({ processID });

    if (!result) {
      return { success: false };
    }

    return {
      success: true,
      code: result.code,
      name: result.name,
      expiresAt: result.expiresAt.getTime(),
    };
  } catch (error) {
    console.error("[v0] requestVerifyCode failed:", error);
    return { success: false };
  }
};
