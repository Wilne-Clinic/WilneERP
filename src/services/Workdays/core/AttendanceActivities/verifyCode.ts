// src/services/Workdays/core/AttendanceActivities/verifyCode.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceActivities, StateType } from "./schema";

export type VerifyCodeParams = {
  activityID: string;
  code: string;
};

export type VerifyCodeResult =
  | { success: true }
  | { success: false; attempts: number };

export const verifyCode = async (params: VerifyCodeParams): Promise<VerifyCodeResult> => {
  const StateStore = await connectStateStore<IAttendanceActivities>(StateType);
  const INVALID_ACTIVITY = { success: false, attempts: -1 } as const;

  const item = await StateStore.findOne({ _id: params.activityID });

  if (!item) {
    return INVALID_ACTIVITY;
  }

  const isExpired = Date.now() > new Date(item.expiresAt).getTime();

  if (isExpired) {
    await StateStore.deleteOne({ _id: params.activityID });
    return INVALID_ACTIVITY;
  }

  if (item.verifyCode === params.code) {
    await StateStore.deleteOne({ _id: params.activityID });
    return { success: true };
  }

  const updated = await StateStore.findOneAndUpdate(
    { _id: params.activityID },
    { $inc: { failedAttempts: 1 } },
    { returnDocument: "after" }
  );

  if (!updated) {
    return INVALID_ACTIVITY;
  }

  if (updated.failedAttempts >= 3) {
    await StateStore.deleteOne({ _id: params.activityID });
    return INVALID_ACTIVITY;
  }

  return {
    success: false,
    attempts: updated.failedAttempts,
  };
};
