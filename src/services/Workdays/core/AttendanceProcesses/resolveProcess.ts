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
    return item;
  }

  let id = "";
  do {
    id = generateCode(6);
    item = await StateStore.findOne({ _id: id });
  } while (item !== null);

  console.log(id);
};
