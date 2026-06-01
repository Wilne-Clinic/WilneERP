"use client";

import Link from "next/link";
import { Plus, Settings, Save, X } from "lucide-react";
import { PageControlBar } from "@/components/core/page-control-bar";
import { usePageTranslations } from "@/lib/i18n/usePageTranslations";
import { Button } from "@/components/ui/button";

export default function NewEmployeePage() {
  const t = usePageTranslations("hr", "employees");

  return (
    <div className="flex h-full flex-col">
      {/* Form page: left-only, no center/right */}
      <PageControlBar
        left={
          <>
            <Button variant="default" size="sm" className="gap-1" disabled>
              <Plus data-icon="inline-start" />
              {t("new")}
            </Button>
            {/* Breadcrumb */}
            <Link
              href="/hr/employees"
              className="text-sm font-medium text-primary hover:underline"
            >
              {t("title")}
            </Link>
            <span className="text-sm font-semibold text-foreground">
              / New
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="size-7 p-0 text-muted-foreground hover:text-foreground"
            >
              <Settings className="size-4" />
            </Button>
            {/* Save / Discard */}
            <Button variant="ghost" size="sm" className="size-7 p-0 text-muted-foreground hover:text-foreground">
              <Save className="size-4" />
            </Button>
            <Button variant="ghost" size="sm" className="size-7 p-0 text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </Button>
          </>
        }
      />

      {/* Form content area */}
      <div className="flex flex-1 overflow-auto">
        {/* Main form */}
        <div className="flex-1 bg-background p-6">
          <div className="rounded-md border border-border p-6">
            <p className="text-sm text-muted-foreground">
              Employee form fields will render here.
            </p>
          </div>
        </div>
        {/* Chatter panel */}
        <div className="hidden w-80 shrink-0 border-l border-border bg-background p-4 lg:flex lg:flex-col">
          <div className="flex gap-2 border-b border-border pb-3">
            <Button variant="default" size="sm">Send message</Button>
            <Button variant="ghost" size="sm">Log note</Button>
            <Button variant="ghost" size="sm">Activity</Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Chatter thread will render here.</p>
        </div>
      </div>
    </div>
  );
}
