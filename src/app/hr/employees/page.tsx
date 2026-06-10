import { listEmployees } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";
import { EmployeesListView } from "@/features/hr/components/EmployeesListView";

export default async function EmployeesPage() {
  const employees = await listEmployees();

  return <EmployeesListView employees={employees} />;
}
