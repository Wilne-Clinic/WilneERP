import { connectStateStore } from "@/lib/data/connectStateStore";
import { IDepartment } from "@/services/HR/projections/Departments/schema";
import { StateType } from "../schema";

export const getAllDepartments = async(): Promise<IDepartment[]> => {
  const StateStore = await connectStateStore<IDepartment>(StateType);

  return await StateStore.find({}).toArray();
};
