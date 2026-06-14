// src/services/HR/projections/EmployeeProfiles/qr/listEmployees.ts

import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { connectStateStoreDB } from "@/lib/data/connectStateStore";
import { StateType } from "../schema";

export interface IEmployeesListItem extends Omit<IEmployeeProfile, "compensation" | "leaveAllowances"> { }

export async function listEmployees() {
  const db = await connectStateStoreDB();

  const pipeline = [{
    $project: {
      _id: 1,
      name: 1,
      email: 1,
      mobile: 1,
      status: 1,
      position: 1,
      departmentID: 1,
      managerID: 1,
      _version: 1,
      _updatedAt: 1,
    },
  }, {
    $sort: { name: 1 }
  }];

  return db.collection(StateType).aggregate<IEmployeesListItem>(pipeline).toArray();
}
