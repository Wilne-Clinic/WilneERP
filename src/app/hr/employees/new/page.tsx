"use client";

import { useState, useEffect } from "react";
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
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { DatePicker } from "@/components/common/date-picker";
import { toCommon } from "@/lib/i18n/toCommon";
import { createEmployeeAction } from "@/features/hr/actions/createEmployeeAction";
import { getAllDepartmentsAction, DepartmentOption } from "@/features/hr/actions/getAllDepartmentsAction";
import { GenderType, OfficialDocumentType } from "@/services/HR/projections/PersonalProfiles/schema";
import { transformToDateUTC } from "@/lib/dt";
import { CreateDepartmentSheet } from "@/features/hr/components/CreateDepartmentSheet";
import { Plus } from "lucide-react";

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

  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState("personal");
  const [isSaving, setIsSaving] = useState(false);
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [showCreateDepartment, setShowCreateDepartment] = useState(false);

  // Load departments on mount
  useEffect(() => {
    getAllDepartmentsAction().then(setDepartments);
  }, []);

  const handleInput = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDate = (field: keyof EmployeeFormData, date: Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: date }));
    // Clear invalid state when user fills the field
    if (date) {
      setInvalidFields((prev) => {
        const next = new Set(prev);
        next.delete(field);
        return next;
      });
    }
  };

  const requiredFields = [
    "firstName",
    "displayName",
    "gender",
    "birthdate",
    "documentType",
    "documentID",
    "documentExpiry",
    "email",
    "joiningDate",
  ] as const;

  const validate = (): boolean => {
    const invalid = new Set<string>();

    requiredFields.forEach((field) => {
      const value = formData[field];
      if (!value || (typeof value === "string" && !value.trim())) {
        invalid.add(field);
      }
    });

    if (invalid.size > 0) {
      setInvalidFields(invalid);

      // Switch to tab with first invalid field
      if (invalid.has("firstName") || invalid.has("displayName") || invalid.has("gender") || invalid.has("birthdate") || invalid.has("documentType") || invalid.has("documentID") || invalid.has("documentExpiry") || invalid.has("email")) {
        setActiveTab("personal");
      } else if (invalid.has("joiningDate")) {
        setActiveTab("work");
      }

      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validate()) {
      return;
    }

    setIsSaving(true);

    try {
      // Build address object (undefined if all fields empty)
      const address = formData.street || formData.city || formData.state || formData.postal || formData.country
        ? {
            street: formData.street,
            city: formData.city,
            state: formData.state,
            postal: formData.postal,
            country: formData.country,
          }
        : undefined;

      const result = await createEmployeeAction({
        firstname: formData.firstName,
        lastname: formData.lastName,
        name: formData.displayName,
        gender: formData.gender as GenderType,
        birthdate: transformToDateUTC(formData.birthdate!),
        email: formData.email,
        mobile: formData.mobile,
        officialDocumentType: formData.documentType as OfficialDocumentType,
        officialDocumentID: formData.documentID,
        officialDocumentExpiry: transformToDateUTC(formData.documentExpiry!),
        departmentID: formData.departmentID || undefined,
        position: formData.position || undefined,
        joiningDate: formData.joiningDate ? transformToDateUTC(formData.joiningDate) : undefined,
        address,
      });

      if (result.success) {
        router.push(`/hr/employees/${result._id}`);
      } else {
        // TODO: handle error (show toast or notification)
        console.error("Failed to create employee");
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={c.actions.new()}
        isSaving={isSaving}
        onBack={() => router.back()}
        onSave={handleSave}
        onDiscard={() => router.push("/hr/employees")}
      />

      <PageContent>
        <div className="mx-auto max-w-3xl p-4 md:p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full gap-3">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="personal" className={invalidFields.has("firstName") || invalidFields.has("displayName") || invalidFields.has("gender") || invalidFields.has("birthdate") || invalidFields.has("documentType") || invalidFields.has("documentID") || invalidFields.has("documentExpiry") || invalidFields.has("email") ? "data-[state=active]:text-destructive" : ""}>
                Personal
              </TabsTrigger>
              <TabsTrigger value="work" className={invalidFields.has("joiningDate") ? "data-[state=active]:text-destructive" : ""}>
                Work
              </TabsTrigger>
            </TabsList>

            {/* ── Personal Tab ── */}
            <TabsContent value="personal" className="space-y-6 pt-4">

              <FormSection title="Personal Information">
                {/* 2-col on md+, 1-col on mobile */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="First Name" required invalid={invalidFields.has("firstName")}>
                    <Input
                      placeholder="First name"
                      aria-invalid={invalidFields.has("firstName")}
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
                    <FormField label="Display Name" required invalid={invalidFields.has("displayName")}>
                      <Input
                        placeholder="Display name"
                        aria-invalid={invalidFields.has("displayName")}
                        value={formData.displayName}
                        onChange={(e) => handleInput("displayName", e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField label="Gender" required invalid={invalidFields.has("gender")}>
                    <Select
                      value={formData.gender}
                      onValueChange={(v) => {
                        if (v) handleInput("gender", v);
                      }}
                    >
                      <SelectTrigger aria-invalid={invalidFields.has("gender")}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Others">Others</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Birthdate" required invalid={invalidFields.has("birthdate")}>
                    <DatePicker
                      date={formData.birthdate}
                      onChange={(d) => handleDate("birthdate", d)}
                      placeholder="Select birthday"
                      invalid={invalidFields.has("birthdate")}
                      className="w-full md:w-36"
                    />
                  </FormField>

                  <FormField label="Email" required invalid={invalidFields.has("email")}>
                    <Input
                      type="email"
                      placeholder="Email address"
                      aria-invalid={invalidFields.has("email")}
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
                  <FormField label="Document Type" required invalid={invalidFields.has("documentType")}>
                    <Select
                      value={formData.documentType}
                      onValueChange={(v) => {
                        if (v)
                          handleInput("documentType", v)
                      }}
                    >
                      <SelectTrigger aria-invalid={invalidFields.has("documentType")}>
                        <SelectValue placeholder="Select document type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Citizen ID">Citizen ID</SelectItem>
                        <SelectItem value="Passport">Passport</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Expiry Date" required invalid={invalidFields.has("documentExpiry")}>
                    <DatePicker
                      date={formData.documentExpiry}
                      onChange={(d) => handleDate("documentExpiry", d)}
                      placeholder="Select expiry date"
                      invalid={invalidFields.has("documentExpiry")}
                      className="w-full md:w-36"
                    />
                  </FormField>

                  <div className="md:col-span-2">
                    <FormField label="Document ID" required invalid={invalidFields.has("documentID")}>
                      <Input
                        placeholder="1-XXX-XXXX-XX-X"
                        aria-invalid={invalidFields.has("documentID")}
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
                        if (v === "__new__") {
                          setShowCreateDepartment(true);
                        } else if (v) {
                          handleInput("departmentID", v);
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept._id} value={dept._id}>
                            {dept.name}
                          </SelectItem>
                        ))}
                        <SelectItem value="__new__" className="text-primary">
                          <span className="flex items-center gap-1">
                            <Plus className="size-3" />
                            New
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Joining Date" required invalid={invalidFields.has("joiningDate")}>
                    <DatePicker
                      date={formData.joiningDate}
                      onChange={(d) => handleDate("joiningDate", d)}
                      placeholder="Pick joining date"
                      invalid={invalidFields.has("joiningDate")}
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

      <CreateDepartmentSheet
        open={showCreateDepartment}
        onOpenChange={setShowCreateDepartment}
        onCreated={(newDept) => {
          setDepartments((prev) => [...prev, newDept]);
          handleInput("departmentID", newDept._id);
        }}
      />
    </PageContainer>
  );
}
