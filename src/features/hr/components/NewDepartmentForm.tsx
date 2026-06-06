"use client";

import { useState } from "react";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { EmployeeSelect } from "@/features/hr/components/EmployeeSelect";
import { createDepartmentAction, CreateDepartmentParams } from "@/features/hr/actions/createDepartmentAction";

export interface DepartmentFormData {
  name: string;
  headID: string;
}

export interface NewDepartmentFormProps {
  onSaveStart?: () => void;
  onSaveEnd?: () => void;
  onSuccess?: (result: { _id: string; name: string; }) => void;
  onError?: () => void;
  formRef?: React.RefObject<{ save: () => Promise<boolean>; reset: () => void; } | null>;
}

export function NewDepartmentForm({
  onSaveStart,
  onSaveEnd,
  onSuccess,
  onError,
  formRef,
}: NewDepartmentFormProps) {
  const [formData, setFormData] = useState<DepartmentFormData>({
    name: "",
    headID: "",
  });
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());

  const handleInput = (field: keyof DepartmentFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
    if (value.trim()) {
      setInvalidFields((prev) => {
        const next = new Set(prev);
        next.delete(field);
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const invalid = new Set<string>();

    if (!formData.name.trim()) {
      invalid.add("name");
    }

    if (invalid.size > 0) {
      setInvalidFields(invalid);
      return false;
    }

    return true;
  };

  const reset = () => {
    setFormData({ name: "", headID: "" });
    setInvalidFields(new Set());
  };

  const save = async (): Promise<boolean> => {
    if (!validate()) {
      return false;
    }

    onSaveStart?.();

    try {
      const params: CreateDepartmentParams = {
        name: formData.name.trim(),
        headID: formData.headID || undefined,
      };

      const result = await createDepartmentAction(params);

      if (result.success) {
        onSuccess?.({ _id: result._id, name: formData.name.trim() });
        return true;
      } else {
        onError?.();
        return false;
      }
    } finally {
      onSaveEnd?.();
    }
  };

  // Expose save and reset methods via ref
  if (formRef) {
    formRef.current = { save, reset };
  }

  return (
    <div className="flex flex-col gap-4">
      <FormField label="Name" required invalid={invalidFields.has("name")}>
        <Input
          value={formData.name}
          aria-invalid={invalidFields.has("name")}
          placeholder="Department name"
          onChange={(e) => handleInput("name", e.target.value)}
          autoFocus
        />
      </FormField>

      <FormField label="Head of Department">
        <EmployeeSelect
          value={formData.headID}
          placeholder="Select head of department"
          onChange={(id) => handleInput("headID", id)}
          className="min-w-32"
        />
      </FormField>
    </div>
  );
}
