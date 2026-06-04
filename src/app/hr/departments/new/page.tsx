"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { toCommon } from "@/lib/i18n/toCommon";
import { createDepartmentAction } from "@/features/hr/actions/createDepartmentAction";

interface DepartmentFormData {
  name: string;
  managerID: string;
  description: string;
}

export default function NewDepartmentPage() {
  const router = useRouter();
  const t = toTranslations("hr").pages("departments");
  const c = toCommon();

  const [formData, setFormData] = useState<DepartmentFormData>({
    name: "",
    managerID: "",
    description: "",
  });

  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);

  const handleInput = (field: keyof DepartmentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear invalid state when user fills the field
    if (value.trim()) {
      setInvalidFields((prev) => {
        const next = new Set(prev);
        next.delete(field);
        return next;
      });
    }
  };

  const requiredFields = ["name"] as const;

  const validate = (): boolean => {
    const invalid = new Set<string>();

    requiredFields.forEach((field) => {
      const value = formData[field];
      if (!value || !value.trim()) {
        invalid.add(field);
      }
    });

    if (invalid.size > 0) {
      setInvalidFields(invalid);
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validate()) {
      return;
    }

    setIsSaving(true);

    try {
      const result = await createDepartmentAction({
        name: formData.name,
        managerID: formData.managerID || undefined,
        description: formData.description || undefined,
      });

      if (result.success) {
        router.push(`/hr/departments/${result._id}`);
      } else {
        // TODO: handle error (show toast or notification)
        console.error("Failed to create department");
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={c.actions.new()}
        isSaving={isSaving}
        onBack={() => router.back()}
        onSave={handleSave}
        onDiscard={() => router.push("/hr/departments")}
      />

      <PageContent>
        <div className="mx-auto max-w-3xl p-4 md:p-6">
          <FormSection title="Department Information">
            <div className="flex flex-col gap-4">
              <FormField label="Name" required invalid={invalidFields.has("name")}>
                <Input
                  placeholder="Department name"
                  aria-invalid={invalidFields.has("name")}
                  value={formData.name}
                  onChange={(e) => handleInput("name", e.target.value)}
                />
              </FormField>

              <FormField label="Manager">
                <Input
                  placeholder="Select manager"
                  value={formData.managerID}
                  onChange={(e) => handleInput("managerID", e.target.value)}
                  disabled
                />
              </FormField>

              <FormField label="Description">
                <textarea
                  placeholder="Department description"
                  value={formData.description}
                  onChange={(e) => handleInput("description", e.target.value)}
                  rows={3}
                  className="flex min-h-16 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                />
              </FormField>
            </div>
          </FormSection>
        </div>
      </PageContent>
    </PageContainer>
  );
}
