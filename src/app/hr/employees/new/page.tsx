"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { PageEditBar } from "@/components/core/page-edit-bar";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { DatePicker } from "@/components/common/date-picker";
import { toCommon } from "@/lib/i18n/toCommon";

interface EmployeeFormData {
  // Personal
  firstName: string;
  lastName: string;
  displayName: string;
  gender: string;
  birthdate: Date | undefined;
  email: string;
  mobile: string;
  // Official Document
  documentType: string;
  documentID: string;
  documentExpiry: Date | undefined;
  // Work
  departmentID: string;
  position: string;
  joiningDate: Date | undefined;
  // Address
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
}

export default function NewEmployeePage() {
  const router = useRouter();
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();

  const [formData, setFormData] = useState<EmployeeFormData>({
    firstName: "",
    lastName: "",
    displayName: "",
    gender: "",
    birthdate: undefined,
    email: "",
    mobile: "",
    documentType: "",
    documentID: "",
    documentExpiry: undefined,
    departmentID: "",
    position: "",
    joiningDate: undefined,
    street: "",
    city: "",
    state: "",
    postal: "",
    country: "",
  });

  const handleInput = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDate = (field: keyof EmployeeFormData, date: Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: date ?? null }));
  };

  const handleSave = async () => {
    // TODO: Step 2 — validation + server action
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={c.actions.new()}
        isSaving={false}
        onBack={() => router.back()}
        onSave={handleSave}
        onDiscard={() => router.push("/hr/employees")}
      />

      <PageContent>
        <div className="mx-auto max-w-3xl p-4 md:p-6">
          <Tabs defaultValue="personal" className="w-full gap-3">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="work">Work</TabsTrigger>
            </TabsList>

            {/* ── Personal Tab ── */}
            <TabsContent value="personal" className="space-y-6 pt-4">

              <FormSection title="Personal Information">
                {/* 2-col on md+, 1-col on mobile */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="First Name" required>
                    <Input
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={(e) => handleInput("firstName", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Last Name">
                    <Input
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={(e) => handleInput("lastName", e.target.value)}
                    />
                  </FormField>

                  {/* Display Name spans full width */}
                  <div className="md:col-span-2">
                    <FormField label="Display Name" required>
                      <Input
                        placeholder="Display name"
                        value={formData.displayName}
                        onChange={(e) => handleInput("displayName", e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField label="Gender">
                    <Select
                      value={formData.gender}
                      onValueChange={(v) => {
                        if (v) handleInput("gender", v);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Others">Others</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Birthdate" required>
                    <DatePicker
                      date={formData.birthdate}
                      onChange={(d) => handleDate("birthdate", d)}
                      placeholder="Select birthday"
                      className="w-full md:w-36"
                    />
                  </FormField>

                  <FormField label="Email" required>
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={formData.email}
                      onChange={(e) => handleInput("email", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Mobile">
                    <Input
                      type="tel"
                      placeholder="0812345678"
                      value={formData.mobile}
                      onChange={(e) => handleInput("mobile", e.target.value)}
                    />
                  </FormField>
                </div>
              </FormSection>

              <FormSection title="Official Document">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Document Type" required>
                    <Select
                      value={formData.documentType}
                      onValueChange={(v) => {
                        if (v)
                          handleInput("documentType", v)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select document type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Citizen ID">Citizen ID</SelectItem>
                        <SelectItem value="Passport">Passport</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Expiry Date" required>
                    <DatePicker
                      date={formData.documentExpiry}
                      onChange={(d) => handleDate("documentExpiry", d)}
                      placeholder="Select expiry date"
                      className="w-full md:w-36"
                    />
                  </FormField>

                  <div className="md:col-span-2">
                    <FormField label="Document ID" required>
                      <Input
                        placeholder="1-XXX-XXXX-XX-X"
                        value={formData.documentID}
                        onChange={(e) => handleInput("documentID", e.target.value)}
                      />
                    </FormField>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Address">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <FormField label="Street">
                      <Input
                        placeholder="Street address"
                        value={formData.street}
                        onChange={(e) => handleInput("street", e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField label="City">
                    <Input
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => handleInput("city", e.target.value)}
                    />
                  </FormField>

                  <FormField label="State / Province">
                    <Input
                      placeholder="State"
                      value={formData.state}
                      onChange={(e) => handleInput("state", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Postal Code">
                    <Input
                      placeholder="Postal Code"
                      value={formData.postal}
                      onChange={(e) => handleInput("postal", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Country">
                    <Input
                      placeholder="Country"
                      value={formData.country}
                      onChange={(e) => handleInput("country", e.target.value)}
                    />
                  </FormField>
                </div>
              </FormSection>
            </TabsContent>

            {/* ── Work Tab ── */}
            <TabsContent value="work" className="space-y-6 pt-4">

              <FormSection title="Work Information">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Department">
                    <Select
                      value={formData.departmentID}
                      onValueChange={(v) => {
                        if (v)
                          handleInput("departmentID", v)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dept-1">Administration</SelectItem>
                        <SelectItem value="dept-2">Management</SelectItem>
                        <SelectItem value="dept-3">Research &amp; Development</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Joining Date">
                    <DatePicker
                      date={formData.joiningDate}
                      onChange={(d) => handleDate("joiningDate", d)}
                      placeholder="Pick joining date"
                    />
                  </FormField>

                  <div className="md:col-span-2">
                    <FormField label="Position">
                      <Input
                        placeholder="e.g. Software Engineer"
                        value={formData.position}
                        onChange={(e) => handleInput("position", e.target.value)}
                      />
                    </FormField>
                  </div>
                </div>
              </FormSection>

            </TabsContent>
          </Tabs>
        </div>
      </PageContent>
    </PageContainer>
  );
}
