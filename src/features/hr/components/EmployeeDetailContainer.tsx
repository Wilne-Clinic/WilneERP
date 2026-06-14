// src/features/hr/components/EmployeeDetailContainer.tsx
"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { IPersonalProfile } from "@/services/HR/projections/PersonalProfiles/schema";
import { StatefulForm } from "@/components/core/stateful-form";
import { EmployeeDetail, IEmployeeFormHandle, buildInitialData, serializeEmployeeData } from "./EmployeeDetail";

interface EmployeesDetailContainerProps {
  mode?: "create" | "edit";
  employee?: IEmployeeProfile;
  personal?: IPersonalProfile;
}

export function EmployeesDetailContainer({ mode = "edit", employee, personal }: EmployeesDetailContainerProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();
  const formRef = useRef<IEmployeeFormHandle>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [revision, setRevision] = useState(0);
  const revisionate = () => setRevision((t) => t + 1);
  const serializedBaseline = useMemo(() => serializeEmployeeData(buildInitialData(employee, personal)), [employee, personal]);

  const handleSave = async () => {
    setIsProcessing(true);
    try {
      await formRef.current?.save();
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDiscard = () => {
    formRef.current?.reset();
    setIsChanging(false);
    revisionate();
  };

  const subtitle = mode === "create" ? c.actions.new() : employee?.name ?? "";

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={subtitle}
        addNew={{
          label: c.actions.new(),
          onClick: "/hr/employees/new"
        }}
        isChanging={isChanging}
        isProcessing={isProcessing}
        onBack={"/hr/employees"}
        onDiscard={handleDiscard}
        onSave={handleSave}
      >
      </PageEditBar>

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-6xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <StatefulForm
            initialData={serializedBaseline}
            getCurrentData={() => formRef.current?.getData() ?? buildInitialData(employee, personal)}
            serializeData={serializeEmployeeData}
            revision={revision}
            onChanged={setIsChanging}
          >
            <EmployeeDetail
              ref={formRef}
              mode={mode}
              employee={employee}
              personal={personal}
              onChanged={revisionate}
              onSaved={() => router.push("/hr/employees")}
            />
          </StatefulForm>
        </div>
      </PageContent>
    </PageContainer>
  );
}
