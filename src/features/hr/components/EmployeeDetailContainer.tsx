"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { IPersonalProfile } from "@/services/HR/projections/PersonalProfiles/schema";
import { EmployeesDetail } from "./EmployeeDetail";

interface EmployeesDetailContainerProps {
  employee: IEmployeeProfile;
  personal: IPersonalProfile;
}

export function EmployeesDetailContainer({ employee, personal }: EmployeesDetailContainerProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={employee.name}
        isSaving={false}
        onBack={"/hr/employees"}
        onDiscard={() => { }}
        onSave={() => { }}
      >
      </PageEditBar>

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-4xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <EmployeesDetail
            employee={employee}
            personal={personal}
          />
        </div>

      </PageContent>
    </PageContainer>
  );
}
