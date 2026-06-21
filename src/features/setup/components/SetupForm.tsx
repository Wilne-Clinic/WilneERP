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
  password: string;
  passwordConfirm: string;
  firstName: string;
  lastName: string;
  mobile: string;
  position: string;
}

const INITIAL_DATA: ISetupFormData = {
  name: "",
  email: "",
  password: "",
  passwordConfirm: "",
  firstName: "",
  lastName: "",
  mobile: "",
  position: "",
};

export const SetupForm = () => {
  const [formData, setFormData] = useState<ISetupFormData>(INITIAL_DATA);
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const [passwordError, setPasswordError] = useState<string | null>(null);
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
    if (field === "password" || field === "passwordConfirm") {
      setPasswordError(null);
    }
  };

  const validate = (): boolean => {
    const invalid = new Set<string>();
    let pwError: string | null = null;

    if (!formData.name.trim()) {
      invalid.add("name");
    }
    if (!formData.email.trim()) {
      invalid.add("email");
    }
    if (!formData.password) {
      invalid.add("password");
    }
    if (!formData.passwordConfirm) {
      invalid.add("passwordConfirm");
    }
    if (
      formData.password &&
      formData.passwordConfirm &&
      formData.password !== formData.passwordConfirm
    ) {
      invalid.add("password");
      invalid.add("passwordConfirm");
      pwError = "Passwords do not match.";
    }

    setInvalidFields(invalid);
    setPasswordError(pwError);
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
        password: formData.password,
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

      <FormField
        label="Password"
        required
        invalid={invalidFields.has("password")}
      >
        <Input
          type="password"
          value={formData.password}
          aria-invalid={invalidFields.has("password")}
          placeholder="Password"
          autoComplete="new-password"
          onChange={(e) => handleInput("password", e.target.value)}
        />
      </FormField>

      <FormField
        label="Confirm Password"
        required
        invalid={invalidFields.has("passwordConfirm")}
      >
        <Input
          type="password"
          value={formData.passwordConfirm}
          aria-invalid={invalidFields.has("passwordConfirm")}
          placeholder="Re-enter password"
          autoComplete="new-password"
          onChange={(e) => handleInput("passwordConfirm", e.target.value)}
        />
      </FormField>

      {passwordError && (
        <p className="text-sm text-destructive" role="alert">
          {passwordError}
        </p>
      )}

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
        {isSaving ? "Creating..." : "Create User"}
      </Button>
    </form>
  );
};
