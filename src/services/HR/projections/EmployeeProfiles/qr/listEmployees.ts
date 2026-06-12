import { EmployeeStatus, IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { connectStateStoreDB } from "@/lib/data/connectStateStore";
import { StateType } from "../schema";

export interface IEmployeesListItem extends Omit<IEmployeeProfile, "compensation" | "email" | "mobile"> {
  name: string;
  email: string | null;
  mobile: string | null;
  status: EmployeeStatus;

  position: string | null;
  departmentID: string | null;
  managerID: string | null;
}

export async function listEmployees() {
  const db = await connectStateStoreDB();

  const pipeline = [{
    $project: {
      compensation: 0,
      leaveAllowances: 0,
    },
  }, {
    $sort: { name: 1 }
  }];

  return db.collection(StateType).aggregate<IEmployeesListItem>(pipeline).toArray();
}
