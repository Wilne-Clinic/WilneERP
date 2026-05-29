import { PageTitle } from "@/components/PageTitle";
import { NewEmployeeForm } from "@/features/hr/employees/components/NewEmployeeForm";

export default function NewEmployeePage() {
  return (
    <div className="mx-auto w-full max-w-3xl pb-8">
      <PageTitle
        eyebrow="HR · Employees"
        title="New Employee"
        description="Capture the full profile to create an employee. Required fields are marked; optional details can be added later."
        className="mb-8"
      />
      <NewEmployeeForm />
    </div>
  );
}
