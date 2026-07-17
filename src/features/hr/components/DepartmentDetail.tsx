"use client";

import { forwardRef, useImperativeHandle, useState } from "react";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { EmployeeSelect } from "@/features/hr/components/EmployeeSelect";
import { updateDepartmentAction } from "@/features/hr/actions/updateDepartmentAction";
import { createDepartmentAction } from "@/features/hr/actions/createDepartmentAction";
import { IDepartment } from "@/services/HR/projections/Departments/schema";
import { serializeFormData } from "@/lib/serializeFormData";

export interface IDepartmentFormHandle {
  save: () => Promise<void>;
  reset: () => void;
  getData: () => IDepartmentFormData;
}

interface IDepartmentDetailProps {
  mode?: "create" | "edit";
  department?: IDepartment;
  onSaved?: () => void;
  onChanged?: () => void;
}

export interface IDepartmentFormData {
  name: string;
  headID: string;
  asstHeadID: string;
}

export const buildInitialData = (department?: IDepartment): IDepartmentFormData => ({
  name: department?.name ?? "",
  headID: department?.headID ?? "",
  asstHeadID: department?.asstHeadID ?? "",
});

export const serializeDepartmentData = (data: IDepartmentFormData) => serializeFormData(data);

export const DepartmentDetail = forwardRef<IDepartmentFormHandle, IDepartmentDetailProps>(({ mode = "edit", department, onSaved, onChanged }, ref) => {
  const [formData, setFormData] = useState<IDepartmentFormData>(() => buildInitialData(department));
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());

  const handleInput = (field: keyof IDepartmentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    onChanged?.();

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
    if (!formData.name.trim()) invalid.add("name");

    setInvalidFields(invalid);
    return invalid.size === 0;
  };

  const save = async () => {
    if (!validate()) {
      return;
    }

    const params = {
      name: formData.name,
      headID: formData.headID || undefined,
      asstHeadID: formData.asstHeadID || undefined,
    };

    const result =
      mode === "create"
        ? await createDepartmentAction(params)
        : await updateDepartmentAction({ _id: department!._id, ...params });

    if (result.success) {
      onSaved?.();
    } else {
      console.error(`[DepartmentDetail] Failed to ${mode} department:`, result.error.message);
    }
  };

  const reset = () => {
    setFormData(buildInitialData(department));
    onChanged?.();
    setInvalidFields(new Set());
  };

  useImperativeHandle(ref, () => ({
    save,
    reset,
    getData: () => formData,
  }), [formData]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      save();
    }
  };

  return (
    <div onKeyDown={handleKeyDown} className="px-6">
      <FormSection title="Department Information">
        <div className="grid grid-cols-1 gap-4">
          <FormField label="Name" required invalid={invalidFields.has("name")}>
            <Input
              name="name"
              placeholder="Department name"
              aria-invalid={invalidFields.has("name")}
              value={formData.name}
              onChange={(e) => handleInput("name", e.target.value)}
            />
          </FormField>

          <FormField label="Head of Department">
            <EmployeeSelect
              value={formData.headID}
              placeholder="Select head of department"
              excludeID={formData.asstHeadID ? [formData.asstHeadID] : []}
              onChange={(id) => handleInput("headID", id)}
              className="min-w-36"
            />
          </FormField>

          <FormField label="Assistant Head">
            <EmployeeSelect
              value={formData.asstHeadID}
              placeholder="Select assistant head"
              excludeID={formData.headID ? [formData.headID] : []}
              onChange={(id) => handleInput("asstHeadID", id)}
              className="min-w-36"
            />
          </FormField>
        </div>
      </FormSection>
    </div>
  );
});

DepartmentDetail.displayName = "DepartmentDetail";
