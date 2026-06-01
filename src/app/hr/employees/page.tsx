"use client";

import { useRouter } from "next/navigation";
import {
  Plus,
  Settings,
  LayoutGrid,
  List,
  Users,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { PageControlBar } from "@/components/core/page-control-bar";
import { Button } from "@/components/ui/button";
import { PageBar } from "@/components/core/page-bar";
import { toTranslations } from "@/lib/i18n/toTranslations";

export default function EmployeesPage() {
  const t = toTranslations("hr").pages("employees");
  const router = useRouter();

  return (
    <div className="flex h-full flex-col">
      <PageBar
        title={t("title")}
        addNew={{
          label: t("new"),
          onClick: () => router.push("/hr/employees/new"),
        }}
        search={{
          placeholder: t("search"),
          onSearch: (query) => {
            // Implement search logic here
            console.log("Searching for:", query);
          },
        }}
      >
        <>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>1-3 / 3</span>
            <Button variant="ghost" size="sm" className="size-7 p-0">
              <ChevronLeft className="size-4" />
            </Button>
            <Button variant="ghost" size="sm" className="size-7 p-0">
              <ChevronRight className="size-4" />
            </Button>
          </div>
          <div className="flex items-center gap-0.5 border-l border-border pl-2">
            <Button
              variant="ghost"
              size="sm"
              className="size-7 bg-muted p-0"
              aria-pressed="true"
            >
              <LayoutGrid className="size-4" />
            </Button>
            <Button variant="ghost" size="sm" className="size-7 p-0">
              <List className="size-4" />
            </Button>
            <Button variant="ghost" size="sm" className="size-7 p-0">
              <Users className="size-4" />
            </Button>
          </div>
        </>
      </PageBar>

      {/* Page Content Area */}
      <div className="flex-1 overflow-auto bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          Employee cards will render here (Kanban / List view)
        </p>
      </div>
    </div>
  );
}
