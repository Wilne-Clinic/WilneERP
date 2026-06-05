"use server";

import { getAllEmployees } from "@/services/HR/projections/PersonalProfiles/qr/getAllEmployees";

export type EmployeeOption = {
  _id: string;
  name: string;
};

export const getAllEmployeesAction = async (): Promise<EmployeeOption[]> => {
  const employees = await getAllEmployees();
  return employees.map((e) => ({ _id: e._id, name: e.name }));
};
