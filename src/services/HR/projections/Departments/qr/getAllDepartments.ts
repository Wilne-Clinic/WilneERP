// src/services/HR/projections/Departments/qr/getAllDepartments.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IDepartment } from "@/services/HR/projections/Departments/schema";
import { StateType } from "../schema";

export const getAllDepartments = async() => {
  const StateStore = await connectStateStore<IDepartment>(StateType);

  return await StateStore.find({}).toArray();
};
