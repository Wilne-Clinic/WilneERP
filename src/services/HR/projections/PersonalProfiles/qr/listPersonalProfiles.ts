import { connectStateStore } from "@/lib/data/connectStateStore";
import { IPersonalProfile } from "@/services/HR/projections/PersonalProfiles/schema";
import { StateType } from "../schema";

export const listPersonalProfiles = async ():Promise<IPersonalProfile[]> => {
  const StateStore = await connectStateStore<IPersonalProfile>(StateType);

  return await StateStore.find({}).toArray();
};
