"use server";

import { DepartmentDetailContainer } from "@/features/hr/components/DepartmentDetailContainer";
import { getByID } from "@/services/HR/projections/Departments/qr/getByID";

interface IDepartmentDetailPageProps {
  params: Promise<{ id: string }>;
}

const DepartmentDetailPage = async ({ params }: IDepartmentDetailPageProps) => {
  const { id } = await params;
  const department = await getByID({ _id: id });

  if (department) {
    return (
      <DepartmentDetailContainer
        department={department}
      />
    );
  }
};

export default DepartmentDetailPage;
