"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { List, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { DataView, DataViewColumn } from "@/components/core/data-view";
import { EmptyState } from "@/components/common/empty-state";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { toCommon } from "@/lib/i18n/toCommon";
import { cn } from "@/lib/utils";
import type { IEmployeesListItem } from "@/services/HR/projections/EmployeeProfiles/qr/listEmployees";

interface EmployeesListViewProps {
  employees: IEmployeesListItem[];
}

const EMPTY = "—";

export function EmployeesListView({ employees }: EmployeesListViewProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"list" | "card">("list");

  // Resolve supervisorID -> employee name from the same list.
  const nameByID = useMemo(() => {
    const map = new Map<string, string>();
    employees.forEach((e) => map.set(e._id, e.name));
    return map;
  }, [employees]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter((e) =>
      [e.name, e.email, e.mobile, e.position]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [employees, query]);

  const columns: DataViewColumn<IEmployeesListItem>[] = [
    {
      key: "name",
      header: t("columns.name"),
      className: "flex-1 font-medium",
      render: (e) => e.name,
    },
    {
      key: "mobile",
      header: t("columns.phone"),
      className: "flex-1",
      hideBelow: "lg",
      render: (e) => e.mobile || EMPTY,
    },
    {
      key: "email",
      header: t("columns.email"),
      className: "flex-1",
      hideBelow: "lg",
      render: (e) => e.email || EMPTY,
    },
    {
      key: "position",
      header: t("columns.job"),
      className: "flex-1",
      render: (e) => e.position || EMPTY,
    },
    {
      key: "manager",
      header: t("columns.manager"),
      className: "flex-1",
      hideBelow: "md",
      render: (e) => (e.managerID ? nameByID.get(e.managerID) ?? EMPTY : EMPTY),
    },
  ];

  return (
    <PageContainer>
      <PageListBar
        title={t("title")}
        addNew={{
          label: c.actions.new(),
          onClick: () => router.push("/hr/employees/new"),
        }}
        search={{
          placeholder: t("search"),
          onSearch: setQuery,
        }}
      >
        <div className="flex items-center gap-0.5 pl-2">
          <Button
            variant="ghost"
            size="sm"
            className={cn("size-7 p-0", mode === "list" && "bg-muted text-foreground")}
            onClick={() => setMode("list")}
            aria-label="List view"
            aria-pressed={mode === "list"}
          >
            <List className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn("size-7 p-0", mode === "card" && "bg-muted text-foreground")}
            onClick={() => setMode("card")}
            aria-label="Card view"
            aria-pressed={mode === "card"}
          >
            <LayoutGrid className="size-4" />
          </Button>
        </div>
      </PageListBar>

      <PageContent>
        {filtered.length === 0 ? (
          <EmptyState
            title={t("emptyTitle")}
            subtitle={t("emptySubtitle")}
            onNew={() => router.push("/hr/employees/new")}
            newLabel={c.actions.new()}
          />
        ) : (
          <div className="p-1">
            <DataView
              items={filtered}
              columns={columns}
              rowKey={(e) => e._id}
              onRowClick={(e) => router.push(`/hr/employees/${e._id}`)}
              mode={mode === "card" ? "card" : "auto"}
            />
          </div>
        )}
      </PageContent>
    </PageContainer>
  );
}
