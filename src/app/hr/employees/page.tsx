"use client";

import { useRouter } from "next/navigation";
import {
  List,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageListBar } from "@/components/core/page-list-bar";
import { EmptyState } from "@/components/common/empty-state";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { toCommon } from "@/lib/i18n/toCommon";

export default function EmployeesPage() {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();

  const router = useRouter();
  const handleSearch = (query: string) => {
  };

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
          onSearch: handleSearch,
        }}
      >
        <div className="flex items-center gap-0.5 pl-2">
          <Button variant="ghost" size="sm" className="size-7 p-0">
            <List className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" className="size-7 p-0">
            <Users className="size-4" />
          </Button>
        </div>
      </PageListBar>

      <PageContent>
        <EmptyState
          title={t("emptyTitle")}
          subtitle={t("emptySubtitle")}
          onNew={() => router.push("/hr/employees/new")}
          newLabel={c.actions.new()}
        />
      </PageContent>

    </PageContainer>
  );
}
