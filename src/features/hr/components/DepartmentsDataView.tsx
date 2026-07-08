"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { DataList, IDataListColumn } from "@/components/common/data-list";
import { EmptyState } from "@/components/common/empty-state";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { toCommon } from "@/lib/i18n/toCommon";
import { IDepartment } from "@/services/HR/projections/Departments/schema";
import { useEmployees } from "@/features/hr/hooks/useHRData";

interface IDepartmentsDataViewProps {
  departments: IDepartment[];
}

export const DepartmentsDataView = ({ departments }: IDepartmentsDataViewProps) => {
  const t = toTranslations("hr").pages("departments");
  const c = toCommon();
  const router = useRouter();
  const { employees } = useEmployees();

  const employeeNames = employees.reduce((result, each) => {
    result[each._id] = each.name;
    return result;
  }, {} as Record<string, string>);

  const columns: IDataListColumn<IDepartment>[] = [{
    key: "name",
    label: t("columns.name"),
    render: (d) => d.name,
    pinned: true,
  }, {
    key: "head",
    label: t("columns.head"),
    render: (d) => d.headID ? employeeNames[d.headID] : null,
    defaultVisible: true,
  }, {
    key: "asstHead",
    label: t("columns.asstHead"),
    render: (d) => d.asstHeadID ? employeeNames[d.asstHeadID] : null,
    defaultVisible: true,
  }];

  return (
    <PageContainer>
      <PageListBar
        title={t("title")}
        NewButtonProps={{
          href: "/hr/departments/new"
        }}
      />

      <PageContent>
        <DataList
          list={departments}
          columns={columns}
          onItemClick={(d) => router.push(`/hr/departments/${d._id}`)}
          empty={
            <EmptyState
              title={t("empty.title")}
              subtitle={t("empty.subtitle")}
              newLabel={c.actions.new()}
              onNew={() => router.push("/hr/departments/new")}
            />
          }
        />
      </PageContent>
    </PageContainer>
  );
};
