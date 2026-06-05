import { connectStateStore } from "@/lib/data/connectStateStore";
import { IPersonalProfile } from "@/services/HR/projections/PersonalProfiles/schema";
import { StateType } from "../schema";

export const getAllEmployees = async () => {
  const StateStore = await connectStateStore<IPersonalProfile>(StateType);

  return await StateStore.find(
    {},
    { projection: { _id: 1, name: 1 } },
  ).toArray();
};
