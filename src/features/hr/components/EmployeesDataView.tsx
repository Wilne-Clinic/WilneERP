"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { DataList, IDataListColumn } from "@/components/data-list";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeesListItem } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";

interface EmployeesDataViewProps {
  employees: IEmployeesListItem[];
}

export function EmployeesDataView({ employees }: EmployeesDataViewProps) {
  const t = toTranslations("hr").pages("employees");
  const router = useRouter();

  const columns: IDataListColumn<IEmployeesListItem>[] = [{
    key: "name",
    label: t("columns.name"),
    render: (i) => i.name,
  }, {
    key: "email",
    label: t("columns.email"),
    render: (i) => i.email,
  }, {
    key: "mobile",
    label: t("columns.mobile"),
    render: (i) => i.mobile
  }];

  return (
    <PageContainer>
      <PageListBar
        title={t("title")}
        NewButtonProps={{
          href: "/hr/employees/new"
        }}
      />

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
