"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IDepartment } from "@/services/HR/projections/Departments/schema";
import { DepartmentDetail, IDepartmentFormHandle, buildInitialData, serializeDepartmentData } from "./DepartmentDetail";
import { StatefulForm } from "@/components/core/stateful-form";

interface IDepartmentDetailContainerProps {
  mode?: "create" | "edit";
  department?: IDepartment;
}

export const DepartmentDetailContainer = ({ mode = "edit", department }: IDepartmentDetailContainerProps) => {
  const t = toTranslations("hr").pages("departments");
  const c = toCommon();
  const router = useRouter();
  const formRef = useRef<IDepartmentFormHandle>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [tick, setTick] = useState(0);
  const triggerReevaluation = () => setTick((t) => t + 1);
  const serializedBaseline = useMemo(() => serializeDepartmentData(buildInitialData(department)), [department]);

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
          subtitle: mode === "create" ? c.actions.new() : department?.name ?? "",
          href: "/hr/departments"
        }}
        NewButtonProps={{
          href: "/hr/departments/new"
        }}
        isChanging={isChanging}
        isProcessing={isProcessing}
        onDiscard={handleDiscard}
        onSave={handleSave}
      >
      </PageEditBar>

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-2xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <StatefulForm
            initialData={serializedBaseline}
            getCurrentData={() => formRef.current?.getData() ?? buildInitialData(department)}
            serialize={serializeDepartmentData}
            updateTick={tick}
            onChanged={setIsChanging}
          >
            <DepartmentDetail
              ref={formRef}
              mode={mode}
              department={department}
              onChanged={triggerReevaluation}
              onSaved={() => router.push("/hr/departments")}
            />
          </StatefulForm>
        </div>
      </PageContent>
    </PageContainer>
  );
};
