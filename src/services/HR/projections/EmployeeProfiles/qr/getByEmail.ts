import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeProfile, StateType } from "../schema";

type GetByEmailParams = {
  email: string;
};

export async function getByEmail({ email }: GetByEmailParams): Promise<IEmployeeProfile | null> {
  const collection = await connectStateStore<IEmployeeProfile>(StateType);
  const item = await collection.findOne({ email });

  return item;
}
