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
import { EmployeeDetail, IEmployeeFormHandle, buildInitialData, serializeEmployeeData } from "./EmployeeDetail";

import { StatefulForm } from "@/components/core/stateful-form";

interface IEmployeesDetailContainerProps {
  mode?: "create" | "edit";
  employee?: IEmployeeProfile;
  personal?: IPersonalProfile;
}

export const EmployeesDetailContainer = ({ mode = "edit", employee, personal }: IEmployeesDetailContainerProps) => {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();
  const formRef = useRef<IEmployeeFormHandle>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [tick, setTick] = useState(0);
  const triggerReevaluation = () => setTick((t) => t + 1);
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
  };

  return (
    <PageContainer>
      <PageEditBar
        header={{
          title: t("title"),
          subtitle: mode === "create" ? c.actions.new() : employee?.name ?? "",
          href: "/hr/employees"
        }}
        NewButtonProps={{
          href: "/hr/employees/new"
        }}
        isChanging={isChanging}
        isProcessing={isProcessing}
        onDiscard={handleDiscard}
        onSave={handleSave}
      >
      </PageEditBar>

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-6xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <StatefulForm
            initialData={serializedBaseline}
            getCurrentData={() => formRef.current?.getData() ?? buildInitialData(employee, personal)}
            serialize={serializeEmployeeData}
            updateTick={tick}
            onChanged={setIsChanging}
          >
            <EmployeeDetail
              ref={formRef}
              mode={mode}
              employee={employee}
              personal={personal}
              onChanged={triggerReevaluation}
              onSaved={() => router.push("/hr/employees")}
            />
          </StatefulForm>
        </div>
      </PageContent>
    </PageContainer>
  );
};
