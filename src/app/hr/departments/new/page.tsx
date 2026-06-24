"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { FormSection } from "@/components/common/form-section";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { toCommon } from "@/lib/i18n/toCommon";
import { NewDepartmentForm } from "@/features/hr/components/NewDepartmentForm";

const NewDepartmentPage = () => {
  const router = useRouter();
  const t = toTranslations("hr").pages("departments");
  const c = toCommon();

  const [isChanging, setIsChanging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const formRef = useRef<{ save: () => Promise<boolean>; reset: () => void } | null>(null);

  const handleSave = async () => {
    await formRef.current?.save();
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={c.actions.new()}
        isChanging={isChanging}
        isProcessing={isProcessing}
        onBack={() => router.back()}
        onSave={handleSave}
        onDiscard={() => router.push("/hr/departments")}
      />

      <PageContent>
        <div className="mx-auto max-w-3xl p-4 md:p-6">
          <FormSection title="Department Information">
            <NewDepartmentForm
              formRef={formRef}
              onSuccess={(result) => {
                router.push(`/hr/departments/${result._id}`);
              }}
              onError={() => {
                console.error("Failed to create department");
              }}
            />
          </FormSection>
        </div>
      </PageContent>
    </PageContainer>
  );
};

export default NewDepartmentPage;
