import { notFound } from "next/navigation";
import { getByID as getEmployeeByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";
import { getByID as getPersonalByID } from "@/services/HR/projections/PersonalProfiles/qr/getByID";
import { EmployeesDetailContainer } from "@/features/hr/components/EmployeeDetailContainer";

interface EmployeeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function EmployeeDetailPage({ params }: EmployeeDetailPageProps) {
  const { id } = await params;

  const [employee, personal] = await Promise.all([
    getEmployeeByID({ _id: id }),
    getPersonalByID({ _id: id }),
  ]);

  if (!employee || !personal) {
    notFound();
  }

  return <EmployeesDetailContainer employee={employee} personal={personal} />;
}
