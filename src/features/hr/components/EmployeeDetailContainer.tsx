"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { IPersonalProfile } from "@/services/HR/projections/PersonalProfiles/schema";
import { EmployeesDetail, EmployeeFormHandle } from "./EmployeeDetail";

interface EmployeesDetailContainerProps {
  employee: IEmployeeProfile;
  personal: IPersonalProfile;
}

export function EmployeesDetailContainer({ employee, personal }: EmployeesDetailContainerProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();
  const formRef = useRef<EmployeeFormHandle>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await formRef.current?.save();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={employee.name}
        isSaving={isSaving}
        onBack={"/hr/employees"}
        onDiscard={() => formRef.current?.reset()}
        onSave={handleSave}
      >
      </PageEditBar>

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-4xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <EmployeesDetail
            ref={formRef}
            employee={employee}
            personal={personal}
            onSaved={() => router.push("/hr/employees")}
          />
        </div>

      </PageContent>
    </PageContainer>
  );
}
