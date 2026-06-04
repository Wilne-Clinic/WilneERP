import { connectStateStore } from "@/lib/data/connectStateStore";
import { StateType } from "../schema";

export const getAllDepartments = async() => {
  const StateStore = await connectStateStore(StateType);

  return await StateStore.find({}).toArray();
};
