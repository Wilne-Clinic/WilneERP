import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceProcesses, StateType } from "./schema";

export type VerifyCodeParams = {
  processID: string;
  code: string;
};

export type VerifyCodeResult =
  | { success: true }
  | { success: false; attempts: number };

export const verifyCode = async (params: VerifyCodeParams): Promise<VerifyCodeResult> => {
  const StateStore = await connectStateStore<IAttendanceProcesses>(StateType);
  const INVALID_PROCESS = { success: false, attempts: -1 } as const;

  const item = await StateStore.findOne({ _id: params.processID });

  if (!item) {
    return INVALID_PROCESS;
  }

  const isExpired = Date.now() > new Date(item.expiresAt).getTime();

  if (isExpired) {
    await StateStore.deleteOne({ _id: params.processID });
    return INVALID_PROCESS;
  }

  if (item.verifyCode === params.code) {
    await StateStore.deleteOne({ _id: params.processID });
    return { success: true };
  }

  const updated = await StateStore.findOneAndUpdate(
    { _id: params.processID },
    { $inc: { failedAttempts: 1 } },
    { returnDocument: "after" }
  );

  if (!updated) {
    return INVALID_PROCESS;
  }

  if (updated.failedAttempts >= 3) {
    await StateStore.deleteOne({ _id: params.processID });
    return INVALID_PROCESS;
  }

  return {
    success: false,
    attempts: updated.failedAttempts,
  };
};
