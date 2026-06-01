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
import { usePageTranslations } from "@/lib/i18n/usePageTranslations";
import { Button } from "@/components/ui/button";

export default function EmployeesPage() {
  const t = usePageTranslations("hr", "employees");
  const router = useRouter();

  return (
    <div className="flex h-full flex-col">
      <PageControlBar
        left={
          <>
            <Button
              variant="default"
              size="sm"
              onClick={() => router.push("/hr/employees/new")}
              className="gap-1"
            >
              <Plus data-icon="inline-start" />
              {t("new")}
            </Button>
            <h1 className="text-sm font-semibold text-foreground">
              {t("title")}
            </h1>
            <Button
              variant="ghost"
              size="sm"
              className="size-7 p-0 text-muted-foreground hover:text-foreground"
            >
              <Settings className="size-4" />
            </Button>
          </>
        }
        center={
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder={t("search")}
              className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        }
        right={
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
        }
      />

      {/* Page Content Area */}
      <div className="flex-1 overflow-auto bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          Employee cards will render here (Kanban / List view)
        </p>
      </div>
    </div>
  );
}
