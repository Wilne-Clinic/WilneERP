"use server";

import { EmployeesDetailContainer } from "@/features/hr/components/EmployeeDetailContainer";

export default async function NewEmployeePage() {
  return <EmployeesDetailContainer mode="create" />;
}
