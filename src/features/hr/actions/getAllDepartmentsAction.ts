"use server";

import { getAllDepartments } from "@/services/HR/projections/Departments/qr/getAllDepartments";

export type DepartmentOption = {
  _id: string;
  name: string;
};

export const getAllDepartmentsAction = async (): Promise<DepartmentOption[]> => {
  const departments = await getAllDepartments();
  
  return departments.map((d) => ({
    _id: d._id,
    name: d.name,
  }));
};
