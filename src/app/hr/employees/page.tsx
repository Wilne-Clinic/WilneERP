import { listEmployees } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";
import { EmployeesDataView } from "@/features/hr/components/EmployeesDataView";

const EmployeesPage = async () => {
  const employees = await listEmployees();

  console.log(employees);

  return (
    <EmployeesDataView
      employees={employees}
    />
  );
};

export default EmployeesPage;
