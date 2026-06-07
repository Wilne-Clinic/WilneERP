"use server";

import { getAllDepartments,  } from "@/services/HR/projections/Departments/qr/getAllDepartments";
import { IDepartment } from "@/services/HR/projections/Departments/schema";

export type { IDepartment } from "@/services/HR/projections/Departments/schema";

export const getAllDepartmentsAction = async (): Promise<IDepartment[]> => {
  const departments = await getAllDepartments();

  return departments;
};
