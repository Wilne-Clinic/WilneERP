"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { DataList, IDataListColumn } from "@/components/data-list";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployee } from "@/services/HR/projections/IEmployee";

interface EmployeesDataViewProps {
  employees: IEmployee[];
}

export function EmployeesDataView({ employees }: EmployeesDataViewProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();

  console.log(employees);

  const columns: IDataListColumn<IEmployee>[] = [
    {
      key: "name",
      label: t("columns.name"),
      className: "flex-1 font-medium",
      render: (e) => e.name,
    },
  ];

  return (
    <PageContainer>
      <PageListBar
        title={t("title")}
        addNew={{
          label: c.actions.new(),
          onClick: "/hr/employees/new"
        }}
      >
      </PageListBar>

      <PageContent>
        <DataList
          list={employees}
          columns={columns}
          onItemClick={(e) => router.push(`/hr/employees/${e._id}`)}
        />
      </PageContent>
    </PageContainer>
  );
}
