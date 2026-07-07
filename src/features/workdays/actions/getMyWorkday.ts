"use server";

import { resolveUserIdentity } from "@/lib/identities/resolveUserIdentity";
import { getByID as getWorkdayByID } from "@/services/Workdays/projections/EmployeeWorkdays/qr/getByID";
import { IEmployeeWorkday } from "@/services/Workdays/projections/EmployeeWorkdays/schema";

export const getMyWorkdayAction = async (): Promise<IEmployeeWorkday | null> => {
  const user = await resolveUserIdentity();
  if (!user) {
    return null;
  }
  return getWorkdayByID({ _id: user.employeeID });
};
