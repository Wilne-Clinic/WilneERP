"use server";

import { DepartmentDetailContainer } from "@/features/hr/components/DepartmentDetailContainer";

const NewDepartmentPage = async () => {
  return <DepartmentDetailContainer mode="create" />;
};

export default NewDepartmentPage;
