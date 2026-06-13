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
import { EmployeeDetail, EmployeeFormHandle, buildInitialData } from "./EmployeeDetail";
import { StatefulForm } from "@/components/core/stateful-form";
import { toUTCDateString } from "@/lib/dt";

interface EmployeesDetailContainerProps {
  mode?: "create" | "edit";
  employee?: IEmployeeProfile;
  personal?: IPersonalProfile;
}

export function EmployeesDetailContainer({ mode = "edit", employee, personal }: EmployeesDetailContainerProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();
  const formRef = useRef<EmployeeFormHandle>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChanging, setIsChanging] = useState(false);

  const [currentFormData, setCurrentFormData] = useState(() => buildInitialData(employee, personal));

  const serializedBaseline = useMemo(() => ({
    name: employee?.name ?? "",
    email: employee?.email ?? "",
    mobile: employee?.mobile ?? "",
    status: employee?.status ?? "Draft",
    position: employee?.position ?? "",
    departmentID: employee?.departmentID ?? "",
    managerID: employee?.managerID ?? "",
    employmentType: employee?.compensation?.type ?? "",
    rate: employee?.compensation ? String(employee.compensation.rate) : "",
    cycle: employee?.compensation?.cycle ?? "",
    contractStart: employee?.compensation?.contractStart ? toUTCDateString(new Date(employee.compensation.contractStart)) : "",
    contractEnd: employee?.compensation?.contractEnd ? toUTCDateString(new Date(employee.compensation.contractEnd)) : "",
    annualLeaveAllowance: employee?.leaveAllowances ? String(employee.leaveAllowances.annualLeaveAllowance) : "",
    sickLeaveAllowance: employee?.leaveAllowances ? String(employee.leaveAllowances.sickLeaveAllowance) : "",
    firstname: personal?.firstname ?? "",
    lastname: personal?.lastname ?? "",
    birthdate: personal?.birthdate ? toUTCDateString(new Date(personal.birthdate)) : "",
    gender: personal?.gender ?? "",
    marital: personal?.marital ?? "",
    nationality: personal?.nationality ?? "",
    citizenID: personal?.citizenID ?? "",
    passport: personal?.passport ?? "",
    personalEmail: personal?.personalEmail ?? "",
    personalMobile: personal?.personalMobile ?? "",
    street: personal?.address?.street ?? "",
    city: personal?.address?.city ?? "",
    state: personal?.address?.state ?? "",
    postal: personal?.address?.postal ?? "",
    country: personal?.address?.country ?? "",
  }), [employee, personal]);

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
    setCurrentFormData(buildInitialData(employee, personal));
    setIsChanging(false);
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
        isProcessing={isProcessing}
        isChanging={isChanging}
        onBack={"/hr/employees"}
        onDiscard={handleDiscard}
        onSave={handleSave}
      >
      </PageEditBar>

      <PageContent className="bg-muted">
        <div className="mx-auto max-w-6xl m-2 border rounded-lg py-4 md:py-8 bg-background">
          <StatefulForm
            initialData={serializedBaseline}
            currentData={currentFormData}
            onChanged={setIsChanging}
          >
            <EmployeeDetail
              ref={formRef}
              mode={mode}
              employee={employee}
              personal={personal}
              onFormDataChange={setCurrentFormData}
              onSaved={() => router.push("/hr/employees")}
            />
          </StatefulForm>
        </div>
      </PageContent>
    </PageContainer>
  );
}
