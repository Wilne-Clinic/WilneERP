"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { SuccessModal } from "@/components/SuccessModal";
import { initiateIdentityAction } from "@/app/admin/identities/initiate/actions";
import type { InitiateIdentityResult } from "@/app/admin/identities/initiate/actions";

interface FormField {
  email: string;
  name: string;
}

const emptyForm: FormField = { email: "", name: "" };

export function InitiateUserForm() {
  const [fields, setFields] = useState<FormField>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormField>>({});
  const [result, setResult] = useState<InitiateIdentityResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const validate = (): boolean => {
    const next: Partial<FormField> = {};
    if (!fields.email || !fields.email.includes("@")) {
      next.email = "Enter a valid email address.";
    }
    if (!fields.name || fields.name.trim().length < 2) {
      next.name = "Full name must be at least 2 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormField]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    startTransition(async () => {
      const res = await initiateIdentityAction(fields);
      setResult(res);
    });
  };

  const handleCloseModal = () => {
    setResult(null);
    setFields(emptyForm);
    setErrors({});
  };

  return (
    <>
      {result?.success && (
        <SuccessModal
          title="Identity initiated"
          description={`The staff identity has been successfully created and is now in INITIAL status. An onboarding email will be sent to the address below.`}
          fields={[
            { label: "Full name", value: fields.name },
            { label: "Email", value: fields.email },
            ...(result.identityID
              ? [{ label: "Identity ID", value: result.identityID, mono: true }]
              : []),
          ]}
          actions={[
            { label: "Initiate another identity", variant: "default", onClick: handleCloseModal },
            { label: "Done", variant: "ghost", onClick: handleCloseModal },
          ]}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {result && !result.success && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/8 px-4 py-3 text-sm text-destructive"
          >
            {result.error}
          </div>
        )}

        <div className="flex flex-col gap-5">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="name"
              className="text-sm font-medium text-foreground"
            >
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Dr. Jane Doe"
              value={fields.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              disabled={isPending}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
            />
            {errors.name && (
              <p id="name-error" className="text-xs text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-foreground"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="staff@wilneclinic.co.za"
              value={fields.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              disabled={isPending}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
            />
            {errors.email && (
              <p id="email-error" className="text-xs text-destructive">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          The identity will be created in <span className="font-medium text-foreground">INITIAL</span> status.
          Staff roles and permissions are configured during the onboarding flow.
        </p>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isPending}
        >
          {isPending ? "Initiating..." : "Initiate identity"}
        </Button>
      </form>
    </>
  );
}
