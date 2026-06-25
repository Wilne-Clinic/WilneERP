import { connectStateStore } from "@/lib/data/connectStateStore";
import { generateCode } from "@/lib/generateCode";
import { IAttendanceProcesses, LifetimeSeconds, StateType } from "./schema";

export type RequestProcessParams = {
  employeeID: string;
  name: string;
};

const ProcessIDLength = 6;
const VerifyCodeLength = 6;

export type RequestProcessResult = {
  _id: string;
  expiresAt: Date;
};

export const requestProcess = async (
  params: RequestProcessParams,
): Promise<RequestProcessResult> => {
  const StateStore = await connectStateStore<IAttendanceProcesses>(StateType);
  let item: IAttendanceProcesses | null = null;
  let id = "";

  item = await StateStore.findOne({ employeeID: params.employeeID });

  if (item) {
    const isExpired = Date.now() > new Date(item.expiresAt).getTime();

    if (isExpired) {
      await StateStore.deleteOne({ _id: item._id });
      item = null;
    } else {
      return { _id: item._id, expiresAt: item.expiresAt };
    }
  }

  do {
    id = generateCode(ProcessIDLength);
    item = await StateStore.findOne({ _id: id });
  } while (item !== null);

  const data: IAttendanceProcesses = {
    _id: id,
    employeeID: params.employeeID,
    name: params.name,
    verifyCode: generateCode(VerifyCodeLength),
    failedAttempts: 0,
    expiresAt: new Date(Date.now() + (LifetimeSeconds * 1000)),
  };

  await StateStore.insertOne(data);

  return { _id: data._id, expiresAt: data.expiresAt };
};
