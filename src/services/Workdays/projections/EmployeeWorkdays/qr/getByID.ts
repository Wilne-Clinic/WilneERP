import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeWorkday, StateType } from "../schema";

type GetByIDParams = {
  _id: string;
};

export const getByID = async ({ _id }: GetByIDParams): Promise<IEmployeeWorkday | null> => {
  const collection = await connectStateStore<IEmployeeWorkday>(StateType);
  const item = await collection.findOne({ _id });

  return item;
};
