// src/lib/identities/resolveUser.ts

import { resolveUserIdentity } from "./resolveUserIdentity";
import { getByID as getProfileByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";
import { getByID as getDepartmentByID } from "@/services/HR/projections/Departments/qr/getByID";
import { DayOfWeek, EmployeeStatus, WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";

export interface IUserProfile {
  _id: string;
  name: string;
  email: string | null;
  mobile: string | null;
  status: EmployeeStatus;
  position: string | null;
  departmentID: string | null;
  departmentName: string | null;
  managerID: string | null;
  managerName: string | null;
  timezone: number;
  officeHours: Partial<Record<DayOfWeek, WorkingHours>>;
}

export const resolveUser = async (): Promise<IUserProfile | null> => {
  const identity = await resolveUserIdentity();

  if (!identity) {
    return null;
  }

  const profile = await getProfileByID({ _id: identity.employeeID });

  if (!profile) {
    return null;
  }

  const department = profile.departmentID ? (await getDepartmentByID({ _id: profile.departmentID }))?.name || null : null;
  const manager = profile.managerID ? (await getProfileByID({ _id: profile.managerID }))?.name || null : null;

  return {
    _id: profile._id,
    name: profile.name,
    email: profile.email,
    mobile: profile.mobile,
    status: profile.status,
    position: profile.position,
    departmentID: profile.departmentID,
    departmentName: department,
    managerID: profile.managerID,
    managerName: manager,
    timezone: profile.timezone,
    officeHours: profile.officeHours,
  };
};
