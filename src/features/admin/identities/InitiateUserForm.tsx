"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { initiateIdentityAction } from "@/app/admin/identities/initiate/actions";
import type { InitiateIdentityResult } from "@/app/admin/identities/initiate/actions";

interface SuccessModalProps {
  identityID: string | undefined;
  name: string;
  email: string;
  onClose: () => void;
}

function SuccessModal({ identityID, name, email, onClose }: SuccessModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
    >
      <div className="bg-card text-card-foreground rounded-xl border border-border shadow-lg w-full max-w-md mx-4 p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 mb-1">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="10" fill="currentColor" className="text-primary/20" />
                <path d="M6 10.5l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
              </svg>
            </span>
            <h2 id="success-modal-title" className="font-heading text-lg font-semibold text-foreground">
              Identity initiated
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The staff identity has been successfully created and is now in{" "}
            <span className="font-medium text-foreground">INITIAL</span> status. An onboarding email will be sent to the address below.
          </p>
        </div>

        <dl className="flex flex-col gap-3 rounded-lg bg-muted/60 border border-border px-5 py-4 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Full name</dt>
            <dd className="font-medium text-foreground text-right">{name}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Email</dt>
            <dd className="font-medium text-foreground text-right">{email}</dd>
          </div>
          {identityID && (
            <div className="flex items-center justify-between gap-4 pt-2 border-t border-border">
              <dt className="text-muted-foreground">Identity ID</dt>
              <dd className="font-mono text-xs text-foreground/80 text-right break-all">{identityID}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col gap-2">
          <Button
            variant="default"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            Initiate another identity
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}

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
          identityID={result.identityID}
          name={fields.name}
          email={fields.email}
          onClose={handleCloseModal}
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
