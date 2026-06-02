"use client";

import { useRouter } from "next/navigation";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { useTranslations } from "next-intl";
import { PageEditBar } from "@/components/core/page-edit-bar";

export default function NewEmployeePage() {
  const router = useRouter();
  const t = toTranslations("hr").pages("employees");
  const tCommon = useTranslations("common");

  const handleSave = async () => {
    // TODO: Implement save logic
    console.log("[v0] Save employee");
  };

  const handleDiscard = () => {
    router.push("/hr/employees");
  };

  return (
    <div className="flex h-full flex-col">
      <PageEditBar
        title={t("newEmployee")}
        breadcrumbLabel={t("title")}
        breadcrumbHref="/hr/employees"
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
      
      <main className="flex-1 overflow-auto bg-background p-4">
        <div className="max-w-2xl">
          <p className="text-sm text-muted-foreground">
            New employee form will be implemented here
          </p>
        </div>
      </main>
    </div>
  );
}
