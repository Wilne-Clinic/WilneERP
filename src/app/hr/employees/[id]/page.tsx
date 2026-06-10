"use server";

import { EmployeesDetailContainer } from "@/features/hr/components/EmployeeDetailContainer";
import { getByID as getEmployeeProfileByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";
import { getByID as getPersonalProfileByID } from "@/services/HR/projections/PersonalProfiles/qr/getByID"

interface EmployeeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function EmployeeDetailPage({ params }: EmployeeDetailPageProps) {
  const { id } = await params;
  const [employee, personal] = await Promise.all([
    getEmployeeProfileByID({ _id: id }),
    getPersonalProfileByID({ _id: id })
  ]);

  if (employee && personal) {
    return (
      <EmployeesDetailContainer
        employee={employee}
        personal={personal}
      />
    );
  }
}
