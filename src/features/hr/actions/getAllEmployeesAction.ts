"use server";

import { listEmployees } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";
export type { IEmployeesListItem } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";

export const getAllEmployeesAction = async () => {
  const list = await listEmployees();

  return list;
};
