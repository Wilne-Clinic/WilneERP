import { connectStateStore } from "@/lib/data/connectStateStore";
import { generateCode } from "@/lib/generateCode";
import { IAttendanceProcesses, LifetimeSeconds, StateType } from "./schema";

export type RequestProcessParams = {
  employeeID: string;
  name: string;
};

const ProcessIDLength = 6;
const VerifyCodeLength = 6;

export const requestProcess = async (params: RequestProcessParams): Promise<string> => {
  const StateStore = await connectStateStore<IAttendanceProcesses>(StateType);
  let item: IAttendanceProcesses | null = null;
  let id = "";

  item = await StateStore.findOne({ employeeID: params.employeeID });

  if (item) {
    return item._id;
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

  return id;
};
