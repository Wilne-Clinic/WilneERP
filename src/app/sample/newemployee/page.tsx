"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const fieldClass =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50";

const labelClass = "text-sm font-medium text-foreground";

const optionalClass = "text-xs font-normal text-muted-foreground";

function Field({
  id,
  label,
  optional,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && <span className={optionalClass}> · Optional</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm">
      <div className="mb-5 flex flex-col gap-1">
        <h2 className="font-heading text-base font-semibold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
      {children}
    </section>
  );
}

export default function NewEmployeeForm() {
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);

  const onFirst = (v: string) => {
    setFName(v);
    if (!nameTouched) setName(`${v} ${lName}`.trim());
  };
  const onLast = (v: string) => {
    setLName(v);
    if (!nameTouched) setName(`${fName} ${v}`.trim());
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            HR · Employees
          </p>
          <h1 className="font-heading text-2xl font-semibold text-foreground text-balance">
            New employee
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Capture the full profile to create an employee. Required fields are marked; optional
            details can be added later.
          </p>
        </header>

        <form
          onSubmit={(e) => e.preventDefault()}
          noValidate
          className="flex flex-col gap-6"
        >
          {/* Identity */}
          <Section
            title="Identity"
            description="Personal details that identify the employee."
          >
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="fName" label="First name">
                  <input
                    id="fName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="e.g. Jane"
                    value={fName}
                    onChange={(e) => onFirst(e.target.value)}
                    className={fieldClass}
                  />
                </Field>
                <Field id="lName" label="Last name" optional>
                  <input
                    id="lName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="e.g. Doe"
                    value={lName}
                    onChange={(e) => onLast(e.target.value)}
                    className={fieldClass}
                  />
                </Field>
              </div>

              <Field
                id="name"
                label="Display name"
                hint="Suggested from the first and last name. You can override it."
              >
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Jane Doe"
                  value={name}
                  onChange={(e) => {
                    setNameTouched(true);
                    setName(e.target.value);
                  }}
                  className={fieldClass}
                />
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="birthdate" label="Date of birth">
                  <input id="birthdate" type="date" className={fieldClass} />
                </Field>
                <Field id="gender" label="Gender">
                  <select id="gender" defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                    <option value="undisclosed">Prefer not to say</option>
                  </select>
                </Field>
              </div>
            </div>
          </Section>

          {/* Official document */}
          <Section
            title="Official document"
            description="Government-issued identification on record for this employee."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field id="officialDocumentType" label="Document type">
                <select id="officialDocumentType" defaultValue="" className={fieldClass}>
                  <option value="" disabled>
                    Select type
                  </option>
                  <option value="passport">Passport</option>
                  <option value="national_id">National ID</option>
                  <option value="drivers_license">Driver&apos;s license</option>
                  <option value="residence_permit">Residence permit</option>
                </select>
              </Field>
              <Field id="officialID" label="Document number">
                <input
                  id="officialID"
                  type="text"
                  placeholder="e.g. P1234567"
                  className={fieldClass}
                />
              </Field>
              <Field id="officialDocumentExpiry" label="Expiry date">
                <input id="officialDocumentExpiry" type="date" className={fieldClass} />
              </Field>
            </div>
          </Section>

          {/* Contact */}
          <Section title="Contact" description="How the organization reaches the employee.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="email" label="Email">
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. jane.doe@company.com"
                  className={fieldClass}
                />
              </Field>
              <Field id="mobile" label="Mobile" optional>
                <input
                  id="mobile"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. +1 555 0100"
                  className={fieldClass}
                />
              </Field>
            </div>
          </Section>

          {/* Address */}
          <Section
            title="Address"
            description="Residential address. This whole section is optional."
          >
            <div className="flex flex-col gap-5">
              <Field id="street" label="Street" optional>
                <input
                  id="street"
                  type="text"
                  autoComplete="address-line1"
                  placeholder="e.g. 123 Market Street"
                  className={fieldClass}
                />
              </Field>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="city" label="City" optional>
                  <input
                    id="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="e.g. San Francisco"
                    className={fieldClass}
                  />
                </Field>
                <Field id="state" label="State / Province" optional>
                  <input
                    id="state"
                    type="text"
                    autoComplete="address-level1"
                    placeholder="e.g. California"
                    className={fieldClass}
                  />
                </Field>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="postal" label="Postal code" optional>
                  <input
                    id="postal"
                    type="text"
                    autoComplete="postal-code"
                    placeholder="e.g. 94103"
                    className={fieldClass}
                  />
                </Field>
                <Field id="country" label="Country" optional>
                  <input
                    id="country"
                    type="text"
                    autoComplete="country-name"
                    placeholder="e.g. United States"
                    className={fieldClass}
                  />
                </Field>
              </div>
            </div>
          </Section>

          {/* Footer actions */}
          <div className="flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between">
            <p className="text-xs text-muted-foreground leading-relaxed">
              On submit, the form will record an{" "}
              <span className="font-medium text-foreground">EmployeeProfileCreated</span> event.
            </p>
            <div className="flex w-full gap-3 sm:w-auto">
              <Button type="button" variant="outline" size="lg" className="flex-1 sm:flex-none">
                Cancel
              </Button>
              <Button type="submit" size="lg" className="flex-1 sm:flex-none">
                Create employee profile
              </Button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
