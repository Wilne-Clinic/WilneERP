import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceProcesses, StateType } from "./schema";

export type RequestCodeParams = {
  processID: string;
};

export const requestCode = async (params: RequestCodeParams): Promise<{
  code: string;
  name: string;
  expiresAt: Date;
} | null> => {
  const StateStore = await connectStateStore<IAttendanceProcesses>(StateType);
  const item = await StateStore.findOne({ _id: params.processID });

  if (item && item.expiresAt > new Date()) {
    return {
      code: item.verifyCode,
      name: item.name,
      expiresAt: item.expiresAt,
    };
  }

  return null;
};
