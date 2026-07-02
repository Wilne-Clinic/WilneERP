// src/lib/identities/resolveUser.ts

import { resolveUserIdentity } from "./resolveUserIdentity";
import { getByID as getProfileByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";

export const resolveUser = async () => {
  const identity = await resolveUserIdentity();

  if (!identity) {
    return null;
  }

  const profile = await getProfileByID({ _id: identity.employeeID });

  if (!profile) {
    return null;
  }

  return {
    employeeID: profile._id,
    name: profile.name,
    email: profile.email,
    mobile: profile.mobile,
    status: profile.status,
    position: profile.position,
    departmentID: profile.departmentID,
    managerID: profile.managerID,
    timezone: profile.timezone,
    officeHours: profile.officeHours,
  };
};
