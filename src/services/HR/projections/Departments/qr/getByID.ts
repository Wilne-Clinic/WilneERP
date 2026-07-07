// src/services/HR/projections/Departments/qr/getByID.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IDepartment, StateType } from "../schema";

type GetByIDParams = {
  _id: string;
};

export const getByID = async ({ _id }: GetByIDParams): Promise<IDepartment | null> => {
  const collection = await connectStateStore<IDepartment>(StateType);
  const item = await collection.findOne({ _id });

  return item;
};
