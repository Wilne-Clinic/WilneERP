import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeProfile, StateType } from "../schema";

type GetByIDParams = {
  _id: string;
};

export const getByID = async ({ _id }: GetByIDParams): Promise<IEmployeeProfile | null> => {
  const collection = await connectStateStore<IEmployeeProfile>(StateType);
  const item = await collection.findOne({ _id });

  return item;
};
