"use server";

import { requestCode } from "@/services/Workdays/core/AttendanceActivities/requestCode";

export type RequestVerifyCodeParams = {
  activityID: string;
};

export type RequestVerifyCodeResult = {
  success: true;
  code: string;
  name: string;
  expiresAt: number;
} | {
  success: false;
};

export const requestVerifyCodeAction = async ({
  activityID,
}: RequestVerifyCodeParams): Promise<RequestVerifyCodeResult> => {
  try {
    const result = await requestCode({ activityID });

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
