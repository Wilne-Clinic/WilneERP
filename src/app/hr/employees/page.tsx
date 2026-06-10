import { listEmployees } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";
import { EmployeesDataView } from "@/features/hr/components/EmployeesDataView";
import { EmployeesListView } from "@/features/hr/components/EmployeesListView";

export default async function EmployeesPage() {
  const employees = await listEmployees();

  return <EmployeesDataView employees={employees} />;
}
