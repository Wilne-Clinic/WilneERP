import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { connectStateStoreDB } from "@/lib/data/connectStateStore";
import { StateType } from "../schema";

export interface IEmployeesListItem extends Omit<IEmployeeProfile, "compensation" | "email" | "mobile"> {
  name: string;
  mobile: string | null;
  email: string | null;
}

export async function listEmployees() {
  const db = await connectStateStoreDB();

  const pipeline = [{
    $lookup: {
      from: "PersonalProfiles",
      localField: "_id",
      foreignField: "_id",
      as: "personals",
    },
  }, {
    $unwind: {
      path: "$personals",
      preserveNullAndEmptyArrays: true
    }
  }, {
    $project: {
      _id: 1,
      departmentID: 1,
      position: 1,
      joiningDate: 1,
      status: 1,
      managerID: 1,
      _version: 1,
      _updatedAt: 1,

      name: { $ifNull: ["$personals.name", "Unknown"] },
      mobile: "$personals.mobile",
      email: "$personals.email",
    },
  }, {
    $sort: { name: 1 }
  }];

  return db.collection(StateType).aggregate<IEmployeesListItem>(pipeline).toArray();
}
