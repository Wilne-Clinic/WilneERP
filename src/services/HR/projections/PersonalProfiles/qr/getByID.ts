import { connectStateStore } from "@/lib/data/connectStateStore";
import { IPersonalProfile, StateType } from "../schema";

type GetByIDParams = {
  _id: string;
};

export async function getByID({ _id }: GetByIDParams): Promise<IPersonalProfile | null> {
  const collection = await connectStateStore<IPersonalProfile>(StateType);
  const item = await collection.findOne({ _id });

  return item;
}
