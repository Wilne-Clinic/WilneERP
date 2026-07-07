// src/services/Workdays/core/AttendanceActivities/requestCode.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { generateCode } from "@/lib/generateCode";
import { IAttendanceActivities, StateType } from "./schema";

const VerifyCodeLength = 6;

export type RequestCodeParams = {
  activityID: string;
};

export type RequestCodeResult = {
  activityID: string;
  code: string;
  name: string;
  expiresAt: Date;
};

const toResult = (activity: IAttendanceActivities | null): RequestCodeResult | null =>
  activity?.verifyCode
    ? {
      activityID: activity._id,
      code: activity.verifyCode,
      name: activity.name,
      expiresAt: activity.expiresAt
    }
    : null;

export const requestCode = async (params: RequestCodeParams): Promise<RequestCodeResult | null> => {
  const StateStore = await connectStateStore<IAttendanceActivities>(StateType);
  const activity = await StateStore.findOne({ _id: params.activityID });

  if (!activity || activity.expiresAt <= new Date()) {
    return null;
  }

  if (activity.verifyCode) {
    return toResult(activity);
  }

  const updated = await StateStore.findOneAndUpdate(
    { _id: params.activityID, verifyCode: { $exists: false } },
    { $set: { verifyCode: generateCode(VerifyCodeLength) } },
    { returnDocument: "after" },
  );
  return toResult(updated ?? await StateStore.findOne({ _id: params.activityID }));
};
