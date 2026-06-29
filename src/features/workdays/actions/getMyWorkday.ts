"use server";

import { resolveUserID } from "@/lib/identities/resolveUserID";
import { getByID as getWorkdayByID } from "@/services/Workdays/projections/EmployeeWorkdays/qr/getByID";
import { IEmployeeWorkday } from "@/services/Workdays/projections/EmployeeWorkdays/schema";

/** Fetches the signed-in employee's workday for today (live attendance state). */
export const getMyWorkdayAction = async (): Promise<IEmployeeWorkday | null> => {
  const userID = await resolveUserID();
  return getWorkdayByID({ _id: userID });
};
