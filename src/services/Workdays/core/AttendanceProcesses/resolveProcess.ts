import { connectStateStore } from "@/lib/data/connectStateStore";
import { IAttendanceProcesses, StateType } from "./schema";
import { generateCode } from "@/lib/generateCode";

export type RequestProcessParams = {
  employeeID: string;
};

export const requestProcess = async (params: RequestProcessParams) => {
  const StateStore = await connectStateStore<IAttendanceProcesses>(StateType);
  let item: IAttendanceProcesses | null = null;

  item = await StateStore.findOne({ employeeID: params.employeeID });

  if (item) {
    return item._id;
  }

  let id = "";
  do {
    id = generateCode(6);
    item = await StateStore.findOne({ _id: id });
  } while (item !== null);

  const data = {
    _id: id,
    employeeID: params.employeeID,
    expiresAt: new Date(Date.now() + (15 * 60 * 1000)),
  };

  await StateStore.insertOne(data);

  return id;
};
