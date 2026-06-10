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
import { EmployeesDetail, type EmployeeFormHandle } from "./EmployeeDetail";

interface EmployeesDetailContainerProps {
  employee: IEmployeeProfile;
  personal: IPersonalProfile;
}

export function EmployeesDetailContainer({ employee, personal }: EmployeesDetailContainerProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();
  const formRef = useRef<EmployeeFormHandle | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    const success = await formRef.current?.save();
    if (success) {
      router.push("/hr/employees");
    }
  };

  const handleDiscard = () => {
    formRef.current?.reset();
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={employee.name}
        isSaving={isSaving}
        onBack={"/hr/employees"}
        onDiscard={handleDiscard}
        onSave={handleSave}
      />

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-4xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <EmployeesDetail
            employee={employee}
            personal={personal}
            formRef={formRef}
            onSaveStart={() => setIsSaving(true)}
            onSaveEnd={() => setIsSaving(false)}
          />
        </div>
      </PageContent>
    </PageContainer>
  );
}
