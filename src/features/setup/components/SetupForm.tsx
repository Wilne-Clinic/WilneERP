"use client";

import { useState } from "react";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  createFirstUserAction,
  CreateFirstUserParams,
} from "@/features/setup/actions/createFirstUserAction";

export interface ISetupFormData {
  name: string;
  email: string;
  firstName: string;
  lastName: string;
  mobile: string;
  position: string;
}

const INITIAL_DATA: ISetupFormData = {
  name: "",
  email: "",
  firstName: "",
  lastName: "",
  mobile: "",
  position: "",
};

export const SetupForm = () => {
  const [formData, setFormData] = useState<ISetupFormData>(INITIAL_DATA);
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);

  const handleInput = (field: keyof ISetupFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    if (!formData.email.trim()) {
      invalid.add("email");
    }

    setInvalidFields(invalid);
    return invalid.size === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSaving(true);

    try {
      const params: CreateFirstUserParams = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        firstName: formData.firstName.trim() || undefined,
        lastName: formData.lastName.trim() || undefined,
        mobile: formData.mobile.trim() || undefined,
        position: formData.position.trim() || undefined,
      };

      await createFirstUserAction(params);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <FormField label="Name" required invalid={invalidFields.has("name")}>
        <Input
          value={formData.name}
          aria-invalid={invalidFields.has("name")}
          placeholder="Display name"
          onChange={(e) => handleInput("name", e.target.value)}
          autoFocus
        />
      </FormField>

      <FormField label="Email" required invalid={invalidFields.has("email")}>
        <Input
          type="email"
          value={formData.email}
          aria-invalid={invalidFields.has("email")}
          placeholder="you@company.com"
          autoComplete="email"
          onChange={(e) => handleInput("email", e.target.value)}
        />
      </FormField>

      <FormField label="First Name">
        <Input
          value={formData.firstName}
          placeholder="First name"
          onChange={(e) => handleInput("firstName", e.target.value)}
        />
      </FormField>

      <FormField label="Last Name">
        <Input
          value={formData.lastName}
          placeholder="Last name"
          onChange={(e) => handleInput("lastName", e.target.value)}
        />
      </FormField>

      <FormField label="Mobile">
        <Input
          type="tel"
          value={formData.mobile}
          placeholder="Mobile number"
          autoComplete="tel"
          onChange={(e) => handleInput("mobile", e.target.value)}
        />
      </FormField>

      <FormField label="Position">
        <Input
          value={formData.position}
          placeholder="Position"
          onChange={(e) => handleInput("position", e.target.value)}
        />
      </FormField>

      <Button type="submit" className="mt-2 w-full" disabled={isSaving}>
        {isSaving ? "Creating..." : "Create user"}
      </Button>
    </form>
  );
};
