"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { DataList, IDataListColumn } from "@/components/common/data-list";
import { EmptyState } from "@/components/common/empty-state";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeesListItem } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";
import { toCommon } from "@/lib/i18n/toCommon";
import { useDepartments } from "@/features/hr/hooks/useHRData";

interface IEmployeesDataViewProps {
  employees: IEmployeesListItem[];
}

export const EmployeesDataView = ({ employees }: IEmployeesDataViewProps) => {
  const c = toCommon();
  const t = toTranslations("hr").pages("employees");
  const router = useRouter();
  const { departments } = useDepartments();

  const managers = employees.reduce((result, each) => {
    result[each._id] = each.name;
    return result;
  }, {} as Record<string, string>);

  const departmentNames = departments.reduce((result, each) => {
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
    key: "department",
    label: t("columns.department"),
    render: (i) => i.departmentID ? departmentNames[i.departmentID] : null,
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
          empty={
            <EmptyState
              title={t("empty.title")}
              subtitle={t("empty.subtitle")}
              newLabel={c.actions.new()}
              onNew={() => router.push("/hr/employees/new")}
            />
          }
        />
      </PageContent>
    </PageContainer>
  );
};
