// src/services/Workdays/core/AttendanceActivities/requestCode.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { generateCode } from "@/lib/generateCode";
import { IAttendanceActivities, StateType } from "./schema";

const VerifyCodeLength = 6;

export type RequestCodeParams = {
  processID: string;
};

export type RequestCodeResult = {
  code: string;
  name: string;
  expiresAt: Date;
};

const toResult = (activity: IAttendanceActivities | null): RequestCodeResult | null =>
  activity?.verifyCode
    ? { code: activity.verifyCode, name: activity.name, expiresAt: activity.expiresAt }
    : null;

export const requestCode = async (params: RequestCodeParams): Promise<RequestCodeResult | null> => {
  const StateStore = await connectStateStore<IAttendanceActivities>(StateType);
  const activity = await StateStore.findOne({ _id: params.processID });

  if (!activity || activity.expiresAt <= new Date()) {
    return null;
  }

  if (activity.verifyCode) {
    return toResult(activity);
  }

  // Set the code only if it hasn't been set yet, so a concurrent request
  // can't generate a second, different code for the same process. If this
  // one loses the race, fall through and read back the winner's code.
  const updated = await StateStore.findOneAndUpdate(
    { _id: params.processID, verifyCode: { $exists: false } },
    { $set: { verifyCode: generateCode(VerifyCodeLength) } },
    { returnDocument: "after" },
  );

  return toResult(updated ?? await StateStore.findOne({ _id: params.processID }));
};
