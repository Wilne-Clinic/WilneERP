"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SuccessModal } from "@/components/SuccessModal";
import { SectionBox } from "@/components/SectionBox";
import { cn } from "@/lib/utils";

import { Field } from "./Field";
import { createEmployeeAction } from "../actions/createEmployee";

const selectClass =
  "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30";

type FormState = {
  fName: string;
  lName: string;
  name: string;
  birthdate: string;
  gender: string;
  officialDocumentType: string;
  officialID: string;
  officialDocumentExpiry: string;
  email: string;
  mobile: string;
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
};

const initialState: FormState = {
  fName: "",
  lName: "",
  name: "",
  birthdate: "",
  gender: "",
  officialDocumentType: "",
  officialID: "",
  officialDocumentExpiry: "",
  email: "",
  mobile: "",
  street: "",
  city: "",
  state: "",
  postal: "",
  country: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewEmployeeForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>(initialState);
  const [nameTouched, setNameTouched] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [created, setCreated] = useState(false);

  const set = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const onFirst = (value: string) => {
    set("fName", value);
    if (!nameTouched) set("name", `${value} ${form.lName}`.trim());
  };

  const onLast = (value: string) => {
    set("lName", value);
    if (!nameTouched) set("name", `${form.fName} ${value}`.trim());
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.fName.trim()) next.fName = "First name is required.";
    if (!form.name.trim()) next.name = "Display name is required.";
    if (!form.birthdate) next.birthdate = "Date of birth is required.";
    if (!form.gender) next.gender = "Select a gender.";
    if (!form.officialDocumentType) next.officialDocumentType = "Select a document type.";
    if (!form.officialID.trim()) next.officialID = "Document number is required.";
    if (!form.officialDocumentExpiry) next.officialDocumentExpiry = "Expiry date is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!emailPattern.test(form.email.trim())) next.email = "Enter a valid email address.";
    return next;
  };

  const buildPayload = () => {
    const hasAddress =
      form.street.trim() ||
      form.city.trim() ||
      form.state.trim() ||
      form.postal.trim() ||
      form.country.trim();

    return {
      officialID: form.officialID.trim(),
      officialDocumentType: form.officialDocumentType,
      officialDocumentExpiry: new Date(form.officialDocumentExpiry),

      fName: form.fName.trim(),
      lName: form.lName.trim() || null,
      name: form.name.trim(),
      birthdate: new Date(form.birthdate),
      gender: form.gender,

      email: form.email.trim(),
      mobile: form.mobile.trim() || null,
      address: hasAddress
        ? {
            street: form.street.trim(),
            city: form.city.trim(),
            state: form.state.trim(),
            postal: form.postal.trim(),
            country: form.country.trim(),
          }
        : null,
    };
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await createEmployeeAction(buildPayload());
      if (result.success) {
        setCreated(true);
      } else {
        setSubmitError(result.error);
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void submit();
  };

  const resetForm = () => {
    setForm(initialState);
    setNameTouched(false);
    setErrors({});
    setCreated(false);
  };

  const successFields = useMemo(
    () => [
      { label: "Name", value: form.name },
      { label: "Email", value: form.email, mono: true },
    ],
    [form.name, form.email],
  );

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {submitError && (
          <Alert variant="destructive">
            <AlertTitle>Could not create employee</AlertTitle>
            <AlertDescription>{submitError}</AlertDescription>
          </Alert>
        )}

        <SectionBox title="Identity" description="Personal details that identify the employee.">
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="fName" label="First name" required error={errors.fName}>
                <Input
                  id="fName"
                  autoComplete="given-name"
                  placeholder="e.g. Jane"
                  value={form.fName}
                  aria-invalid={!!errors.fName}
                  onChange={(e) => onFirst(e.target.value)}
                />
              </Field>
              <Field id="lName" label="Last name">
                <Input
                  id="lName"
                  autoComplete="family-name"
                  placeholder="e.g. Doe"
                  value={form.lName}
                  onChange={(e) => onLast(e.target.value)}
                />
              </Field>
            </div>

            <Field
              id="name"
              label="Display name"
              required
              error={errors.name}
              hint="Suggested from the first and last name. You can override it."
            >
              <Input
                id="name"
                autoComplete="name"
                placeholder="e.g. Jane Doe"
                value={form.name}
                aria-invalid={!!errors.name}
                onChange={(e) => {
                  setNameTouched(true);
                  set("name", e.target.value);
                }}
              />
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="birthdate" label="Date of birth" required error={errors.birthdate}>
                <Input
                  id="birthdate"
                  type="date"
                  value={form.birthdate}
                  aria-invalid={!!errors.birthdate}
                  onChange={(e) => set("birthdate", e.target.value)}
                />
              </Field>
              <Field id="gender" label="Gender" required error={errors.gender}>
                <select
                  id="gender"
                  value={form.gender}
                  aria-invalid={!!errors.gender}
                  onChange={(e) => set("gender", e.target.value)}
                  className={cn(selectClass, !form.gender && "text-muted-foreground")}
                >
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
        </SectionBox>

        <SectionBox
          title="Official document"
          description="Government-issued identification on record for this employee."
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field
              id="officialDocumentType"
              label="Document type"
              required
              error={errors.officialDocumentType}
            >
              <select
                id="officialDocumentType"
                value={form.officialDocumentType}
                aria-invalid={!!errors.officialDocumentType}
                onChange={(e) => set("officialDocumentType", e.target.value)}
                className={cn(selectClass, !form.officialDocumentType && "text-muted-foreground")}
              >
                <option value="" disabled>
                  Select type
                </option>
                <option value="passport">Passport</option>
                <option value="national_id">National ID</option>
                <option value="drivers_license">Driver&apos;s license</option>
                <option value="residence_permit">Residence permit</option>
              </select>
            </Field>
            <Field id="officialID" label="Document number" required error={errors.officialID}>
              <Input
                id="officialID"
                placeholder="e.g. P1234567"
                value={form.officialID}
                aria-invalid={!!errors.officialID}
                onChange={(e) => set("officialID", e.target.value)}
              />
            </Field>
            <Field
              id="officialDocumentExpiry"
              label="Expiry date"
              required
              error={errors.officialDocumentExpiry}
            >
              <Input
                id="officialDocumentExpiry"
                type="date"
                value={form.officialDocumentExpiry}
                aria-invalid={!!errors.officialDocumentExpiry}
                onChange={(e) => set("officialDocumentExpiry", e.target.value)}
              />
            </Field>
          </div>
        </SectionBox>

        <SectionBox title="Contact" description="How the organization reaches the employee.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="email" label="Email" required error={errors.email}>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="e.g. jane.doe@company.com"
                value={form.email}
                aria-invalid={!!errors.email}
                onChange={(e) => set("email", e.target.value)}
              />
            </Field>
            <Field id="mobile" label="Mobile">
              <Input
                id="mobile"
                type="tel"
                autoComplete="tel"
                placeholder="e.g. +1 555 0100"
                value={form.mobile}
                onChange={(e) => set("mobile", e.target.value)}
              />
            </Field>
          </div>
        </SectionBox>

        <SectionBox
          title="Address"
          description="Residential address. This whole section is optional."
        >
          <div className="flex flex-col gap-5">
            <Field id="street" label="Street">
              <Input
                id="street"
                autoComplete="address-line1"
                placeholder="e.g. 123 Market Street"
                value={form.street}
                onChange={(e) => set("street", e.target.value)}
              />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="city" label="City">
                <Input
                  id="city"
                  autoComplete="address-level2"
                  placeholder="e.g. San Francisco"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                />
              </Field>
              <Field id="state" label="State / Province">
                <Input
                  id="state"
                  autoComplete="address-level1"
                  placeholder="e.g. California"
                  value={form.state}
                  onChange={(e) => set("state", e.target.value)}
                />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="postal" label="Postal code">
                <Input
                  id="postal"
                  autoComplete="postal-code"
                  placeholder="e.g. 94103"
                  value={form.postal}
                  onChange={(e) => set("postal", e.target.value)}
                />
              </Field>
              <Field id="country" label="Country">
                <Input
                  id="country"
                  autoComplete="country-name"
                  placeholder="e.g. United States"
                  value={form.country}
                  onChange={(e) => set("country", e.target.value)}
                />
              </Field>
            </div>
          </div>
        </SectionBox>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={submitting}
            onClick={() => router.push("/hr/employees")}
            className="sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            onClick={() => void submit()}
            className="sm:w-auto"
          >
            {submitting ? "Creating…" : "Create employee profile"}
          </Button>
        </div>
      </form>

      {created && (
        <SuccessModal
          title="Employee profile created"
          description="The employee profile has been recorded successfully."
          fields={successFields}
          actions={[
            {
              label: "View employees",
              onClick: () => router.push("/hr/employees"),
            },
            {
              label: "Add another",
              variant: "outline",
              onClick: resetForm,
            },
          ]}
        />
      )}
    </>
  );
}
