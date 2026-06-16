import { listEmployees } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";
import { EmployeesListView } from "@/features/hr/components/EmployeesListView";
import { EmployeesDataView } from "@/features/hr/components/EmployeesDataView";

export default async function EmployeesPage() {
  const employees = await listEmployees();

  console.log(employees);

  return (
    <EmployeesDataView
      employees={employees}
    />
  );
}
