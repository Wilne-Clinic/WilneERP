"use client";

import { useRouter } from "next/navigation";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";

export default function NewEmployeePage() {
  const router = useRouter();
  const t = toTranslations("hr").pages("employees");

  const handleSave = async () => {
    // TODO: Implement save logic
  };

  const handleDiscard = () => {
    router.push("/hr/employees");
  };

  return (
    <div className="flex h-full flex-col">
      <PageEditBar
        title={t("newEmployee")}
        breadcrumbLabel={t("title")}
        breadcrumbHref="/hr/employees"
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
      
      <main className="flex-1 overflow-auto bg-background p-4">
        <div className="mx-auto max-w-2xl space-y-8">
          
          {/* Personal Information */}
          <FormSection title="Personal Information">
            <FormField label="First Name" htmlFor="firstname" required>
              <Input id="firstname" placeholder="e.g. John" />
            </FormField>
            <FormField label="Last Name" htmlFor="lastname">
              <Input id="lastname" placeholder="e.g. Doe" />
            </FormField>
            <FormField label="Display Name" htmlFor="name" required>
              <Input id="name" placeholder="e.g. John Doe" />
            </FormField>
            <FormField label="Gender" htmlFor="gender" required>
              <select
                id="gender"
                className="h-7 w-full rounded-md border border-input bg-input/20 px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                <option value="">Select gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </FormField>
            <FormField label="Birthdate" htmlFor="birthdate" required>
              <Input id="birthdate" type="date" />
            </FormField>
          </FormSection>

          {/* Official Document */}
          <FormSection title="Official Document">
            <FormField label="Document Type" htmlFor="officialDocumentType" required>
              <select
                id="officialDocumentType"
                className="h-7 w-full rounded-md border border-input bg-input/20 px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                <option value="">Select document type</option>
                <option value="ID_CARD">ID Card</option>
                <option value="PASSPORT">Passport</option>
              </select>
            </FormField>
            <FormField label="Document ID" htmlFor="officialDocumentID" required>
              <Input id="officialDocumentID" placeholder="e.g. 1234567890123" />
            </FormField>
            <FormField label="Expiry Date" htmlFor="officialDocumentExpiry" required>
              <Input id="officialDocumentExpiry" type="date" />
            </FormField>
          </FormSection>

          {/* Contact Information */}
          <FormSection title="Contact Information">
            <FormField label="Email" htmlFor="email" required>
              <Input id="email" type="email" placeholder="e.g. john.doe@example.com" />
            </FormField>
            <FormField label="Mobile" htmlFor="mobile">
              <Input id="mobile" type="tel" placeholder="e.g. +66 812 345 678" />
            </FormField>
          </FormSection>

          {/* Address */}
          <FormSection title="Address">
            <FormField label="Street" htmlFor="street">
              <Input id="street" placeholder="e.g. 123 Main Street" />
            </FormField>
            <FormField label="City" htmlFor="city">
              <Input id="city" placeholder="e.g. Bangkok" />
            </FormField>
            <FormField label="State/Province" htmlFor="state">
              <Input id="state" placeholder="e.g. Bangkok" />
            </FormField>
            <FormField label="Postal Code" htmlFor="postal">
              <Input id="postal" placeholder="e.g. 10110" />
            </FormField>
            <FormField label="Country" htmlFor="country">
              <Input id="country" placeholder="e.g. Thailand" />
            </FormField>
          </FormSection>

          {/* Work Information */}
          <FormSection title="Work Information">
            <FormField label="Department" htmlFor="departmentID">
              <select
                id="departmentID"
                className="h-7 w-full rounded-md border border-input bg-input/20 px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                <option value="">Select department</option>
                <option value="dept-1">Administration</option>
                <option value="dept-2">Management</option>
                <option value="dept-3">Research &amp; Development</option>
              </select>
            </FormField>
            <FormField label="Position" htmlFor="position">
              <Input id="position" placeholder="e.g. Software Engineer" />
            </FormField>
            <FormField label="Joining Date" htmlFor="joiningDate">
              <Input id="joiningDate" type="date" />
            </FormField>
          </FormSection>

        </div>
      </main>
    </div>
  );
}
