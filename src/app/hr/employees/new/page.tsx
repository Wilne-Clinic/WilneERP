"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface EmployeeFormData {
  firstName: string;
  lastName: string;
  displayName: string;
  gender: string;
  birthdate: string;
  documentType: string;
  documentID: string;
  documentExpiry: string;
  email: string;
  mobile: string;
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
  departmentID: string;
  position: string;
  joiningDate: string;
}

type TabValue = "personal" | "contact" | "work";

export default function NewEmployeePage() {
  const router = useRouter();
  const t = toTranslations("hr").pages("employees");
  const [activeTab, setActiveTab] = useState<TabValue>("personal");
  const [formData, setFormData] = useState<EmployeeFormData>({
    firstName: "",
    lastName: "",
    displayName: "",
    gender: "",
    birthdate: "",
    documentType: "",
    documentID: "",
    documentExpiry: "",
    email: "",
    mobile: "",
    street: "",
    city: "",
    state: "",
    postal: "",
    country: "",
    departmentID: "",
    position: "",
    joiningDate: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    console.log("[v0] Save employee:", formData);
    // TODO: Implement save logic with validation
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

      <main className="flex-1 overflow-auto bg-background">
        <div className="mx-auto max-w-3xl p-4">
          {/* Tab Navigation */}
          <div className="mb-6 flex gap-1 border-b border-border">
            {(["personal", "contact", "work"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-primary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "personal" && "Personal"}
                {tab === "contact" && "Contact"}
                {tab === "work" && "Work"}
              </button>
            ))}
          </div>

          {/* Personal Tab */}
          {activeTab === "personal" && (
            <div className="space-y-8">
              <FormSection title="Personal Information">
                <FormField label="First Name" htmlFor="firstName" required>
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="e.g. John"
                    value={formData.firstName}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Last Name" htmlFor="lastName">
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="e.g. Doe"
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Display Name" htmlFor="displayName" required>
                  <Input
                    id="displayName"
                    name="displayName"
                    placeholder="e.g. John Doe"
                    value={formData.displayName}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Gender" htmlFor="gender" required>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="h-7 w-full rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="">Select gender</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </FormField>
                <FormField label="Birthdate" htmlFor="birthdate" required>
                  <Input
                    id="birthdate"
                    name="birthdate"
                    type="date"
                    value={formData.birthdate}
                    onChange={handleInputChange}
                  />
                </FormField>
              </FormSection>

              <FormSection title="Official Document">
                <FormField label="Document Type" htmlFor="documentType" required>
                  <select
                    id="documentType"
                    name="documentType"
                    value={formData.documentType}
                    onChange={handleInputChange}
                    className="h-7 w-full rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="">Select document type</option>
                    <option value="ID_CARD">ID Card</option>
                    <option value="PASSPORT">Passport</option>
                  </select>
                </FormField>
                <FormField label="Document ID" htmlFor="documentID" required>
                  <Input
                    id="documentID"
                    name="documentID"
                    placeholder="e.g. 1234567890123"
                    value={formData.documentID}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Expiry Date" htmlFor="documentExpiry" required>
                  <Input
                    id="documentExpiry"
                    name="documentExpiry"
                    type="date"
                    value={formData.documentExpiry}
                    onChange={handleInputChange}
                  />
                </FormField>
              </FormSection>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === "contact" && (
            <div className="space-y-8">
              <FormSection title="Contact Information">
                <FormField label="Email" htmlFor="email" required>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g. john.doe@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Mobile" htmlFor="mobile">
                  <Input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    placeholder="e.g. +66 812 345 678"
                    value={formData.mobile}
                    onChange={handleInputChange}
                  />
                </FormField>
              </FormSection>

              <FormSection title="Address">
                <FormField label="Street" htmlFor="street">
                  <Input
                    id="street"
                    name="street"
                    placeholder="e.g. 123 Main Street"
                    value={formData.street}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="City" htmlFor="city">
                  <Input
                    id="city"
                    name="city"
                    placeholder="e.g. Bangkok"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="State/Province" htmlFor="state">
                  <Input
                    id="state"
                    name="state"
                    placeholder="e.g. Bangkok"
                    value={formData.state}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Postal Code" htmlFor="postal">
                  <Input
                    id="postal"
                    name="postal"
                    placeholder="e.g. 10110"
                    value={formData.postal}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Country" htmlFor="country">
                  <Input
                    id="country"
                    name="country"
                    placeholder="e.g. Thailand"
                    value={formData.country}
                    onChange={handleInputChange}
                  />
                </FormField>
              </FormSection>
            </div>
          )}

          {/* Work Tab */}
          {activeTab === "work" && (
            <div className="space-y-8">
              <FormSection title="Work Information">
                <FormField label="Department" htmlFor="departmentID">
                  <select
                    id="departmentID"
                    name="departmentID"
                    value={formData.departmentID}
                    onChange={handleInputChange}
                    className="h-7 w-full rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="">Select department</option>
                    <option value="dept-1">Administration</option>
                    <option value="dept-2">Management</option>
                    <option value="dept-3">Research &amp; Development</option>
                  </select>
                </FormField>
                <FormField label="Position" htmlFor="position">
                  <Input
                    id="position"
                    name="position"
                    placeholder="e.g. Software Engineer"
                    value={formData.position}
                    onChange={handleInputChange}
                  />
                </FormField>
                <FormField label="Joining Date" htmlFor="joiningDate">
                  <Input
                    id="joiningDate"
                    name="joiningDate"
                    type="date"
                    value={formData.joiningDate}
                    onChange={handleInputChange}
                  />
                </FormField>
              </FormSection>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
