"use server";

import { getAllDepartments } from "@/services/HR/projections/Departments/qr/getAllDepartments";
import { DepartmentsDataView } from "@/features/hr/components/DepartmentsDataView";

const DepartmentsPage = async () => {
  const departments = await getAllDepartments();

  return (
    <DepartmentsDataView
      departments={departments}
    />
  );
};

export default DepartmentsPage;
