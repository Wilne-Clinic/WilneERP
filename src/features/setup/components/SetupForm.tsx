"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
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

type SetupFormField = keyof ISetupFormData;

interface IFieldConfig {
  key: SetupFormField;
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  autoFocus?: boolean;
}

const FIELDS: IFieldConfig[] = [
  { key: "name", label: "Name", required: true, placeholder: "Display name", autoFocus: true },
  { key: "email", label: "Email", required: true, type: "email", placeholder: "you@company.com", autoComplete: "email" },
  { key: "password", label: "Password", required: true, type: "password", placeholder: "Password", autoComplete: "new-password" },
  { key: "passwordConfirm", label: "Confirm Password", required: true, type: "password", placeholder: "Re-enter password", autoComplete: "new-password" },
  { key: "firstName", label: "First Name", placeholder: "First name" },
  { key: "lastName", label: "Last Name", placeholder: "Last name" },
  { key: "mobile", label: "Mobile", type: "tel", placeholder: "Mobile number", autoComplete: "tel" },
  { key: "position", label: "Position", placeholder: "Position" },
];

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
  const router = useRouter();
  const [formData, setFormData] = useState<ISetupFormData>(INITIAL_DATA);
  const [invalidFields, setInvalidFields] = useState<Set<SetupFormField>>(new Set());
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const isLocked = isSaving || isCompleted;

  const handleInput = (field: SetupFormField, value: string) => {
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
    const invalid = new Set<SetupFormField>();
    let pwError: string | null = null;

    for (const field of FIELDS) {
      if (field.required && !formData[field.key].trim()) {
        invalid.add(field.key);
      }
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

      const result = await createFirstUserAction(params);

      if (result.success) {
        setIsCompleted(true);
        toast.success("User created", {
          description: "The first user can now sign in.",
          duration: Infinity,
          action: {
            label: "Sign in",
            onClick: () => router.push("/auth/signin"),
          },
        });
        return;
      }

      toast.error("Could not create user", {
        description: "Something went wrong. Please try again.",
      });
    } catch {
      toast.error("Could not create user", {
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      {FIELDS.map((field) => (
        <Fragment key={field.key}>
          <FormField
            label={field.label}
            required={field.required}
            invalid={invalidFields.has(field.key)}
          >
            <Input
              type={field.type}
              value={formData[field.key]}
              aria-invalid={invalidFields.has(field.key)}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              autoFocus={field.autoFocus}
              disabled={isLocked}
              onChange={(e) => handleInput(field.key, e.target.value)}
            />
          </FormField>

          {field.key === "passwordConfirm" && passwordError && (
            <p className="text-sm text-destructive" role="alert">
              {passwordError}
            </p>
          )}
        </Fragment>
      ))}

      <Button type="submit" className="mt-2 w-full" disabled={isLocked}>
        {isSaving && <Spinner />}
        {isCompleted ? "User Created" : isSaving ? "Creating..." : "Create User"}
      </Button>
    </form>
  );
};
