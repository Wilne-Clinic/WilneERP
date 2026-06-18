"use server";

import { EmployeesDetailContainer } from "@/features/hr/components/EmployeeDetailContainer";

const NewEmployeePage = async () => {
  return <EmployeesDetailContainer mode="create" />;
};

export default NewEmployeePage;
