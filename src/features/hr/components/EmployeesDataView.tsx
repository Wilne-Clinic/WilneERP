"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { DataList, IDataListColumn } from "@/components/common/data-list";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeesListItem } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";

interface IEmployeesDataViewProps {
  employees: IEmployeesListItem[];
}

export const EmployeesDataView = ({ employees }: IEmployeesDataViewProps) => {
  const t = toTranslations("hr").pages("employees");
  const router = useRouter();

  const managers = employees.reduce((result, each) => {
    result[each._id] = each.name;
    return result;
  }, {} as Record<string, string>);

  const columns: IDataListColumn<IEmployeesListItem>[] = [{
    key: "name",
    label: t("columns.name"),
    render: (i) => i.name,
    pinned: true,
  }, {
    key: "email",
    label: t("columns.email"),
    render: (i) => i.email,
    defaultVisible: true,
  }, {
    key: "mobile",
    label: t("columns.mobile"),
    render: (i) => i.mobile,
  }, {
    key: "position",
    label: t("columns.position"),
    render: (i) => i.position,
    defaultVisible: true,
  }, {
    key: "manager",
    label: t("columns.manager"),
    render: (i) => i.managerID ? managers[i.managerID] : null,
    defaultVisible: true,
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
};
