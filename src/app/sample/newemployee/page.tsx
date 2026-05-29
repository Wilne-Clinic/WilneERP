"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SuccessModal } from "@/components/SuccessModal";

interface FormField {
  fName: string;
  lName: string;
  name: string;
}

const emptyForm: FormField = { fName: "", lName: "", name: "" };

const inputClass =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

export default function NewEmployeeMock() {
  const [fields, setFields] = useState<FormField>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormField>>({});
  const [nameTouched, setNameTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormField> = {};
    if (!fields.fName || fields.fName.trim().length < 2) {
      next.fName = "First name must be at least 2 characters.";
    }
    if (!fields.lName || fields.lName.trim().length < 2) {
      next.lName = "Last name must be at least 2 characters.";
    }
    if (!fields.name || fields.name.trim().length < 2) {
      next.name = "Display name must be at least 2 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNameChange = (key: "fName" | "lName") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFields((prev) => {
      const next = { ...prev, [key]: value };
      // Auto-suggest display name from first + last until the user edits it manually.
      if (!nameTouched) {
        next.name = `${next.fName} ${next.lName}`.trim();
      }
      return next;
    });
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleDisplayNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameTouched(true);
    setFields((prev) => ({ ...prev, name: e.target.value }));
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Mock only: no service dispatch.
    setSubmitted(true);
  };

  const handleReset = () => {
    setFields(emptyForm);
    setErrors({});
    setNameTouched(false);
    setSubmitted(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      {submitted && (
        <SuccessModal
          title="Employee profile created"
          description="A new employee profile has been recorded. This is a static design mock — no event was dispatched."
          fields={[
            { label: "First name", value: fields.fName },
            { label: "Last name", value: fields.lName },
            { label: "Display name", value: fields.name },
          ]}
          actions={[
            { label: "Create another", variant: "default", onClick: handleReset },
            { label: "Done", variant: "ghost", onClick: handleReset },
          ]}
        />
      )}

      <div className="w-full max-w-md">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            HR · Employees
          </p>
          <h1 className="font-heading text-2xl font-semibold text-foreground text-balance">
            New employee
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Capture the core identity details to create an employee profile.
          </p>
        </header>

        {/* Form card */}
        <div className="rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="flex flex-col gap-5">
              {/* First / Last name row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="fName" className="text-sm font-medium text-foreground">
                    First name
                  </label>
                  <input
                    id="fName"
                    name="fName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="e.g. Jane"
                    value={fields.fName}
                    onChange={handleNameChange("fName")}
                    aria-invalid={!!errors.fName}
                    aria-describedby={errors.fName ? "fName-error" : undefined}
                    className={inputClass}
                  />
                  {errors.fName && (
                    <p id="fName-error" className="text-xs text-destructive">
                      {errors.fName}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="lName" className="text-sm font-medium text-foreground">
                    Last name
                  </label>
                  <input
                    id="lName"
                    name="lName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="e.g. Doe"
                    value={fields.lName}
                    onChange={handleNameChange("lName")}
                    aria-invalid={!!errors.lName}
                    aria-describedby={errors.lName ? "lName-error" : undefined}
                    className={inputClass}
                  />
                  {errors.lName && (
                    <p id="lName-error" className="text-xs text-destructive">
                      {errors.lName}
                    </p>
                  )}
                </div>
              </div>

              {/* Display name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Display name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Jane Doe"
                  value={fields.name}
                  onChange={handleDisplayNameChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : "name-hint"}
                  className={inputClass}
                />
                {errors.name ? (
                  <p id="name-error" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                ) : (
                  <p id="name-hint" className="text-xs text-muted-foreground">
                    Suggested from the first and last name. You can override it.
                  </p>
                )}
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Submitting will record an{" "}
              <span className="font-medium text-foreground">EmployeeProfileCreated</span> event.
              Roles, contact details, and assignments are added later in the onboarding flow.
            </p>

            <Button type="submit" size="lg" className="w-full">
              Create employee profile
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
