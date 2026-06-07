"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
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
import { getAllDepartmentsAction } from "@/features/hr/actions/getAllDepartmentsAction";
import { GenderType, MaritalStatus, GENDER_TYPES, MARITAL_STATUS } from "@/services/HR/projections/PersonalProfiles/schema";
import { transformToDateUTC } from "@/lib/dt";
import { NewDepartmentDialog } from "@/features/hr/components/NewDepartmentDialog";
import { EmployeeSelect } from "@/features/hr/components/EmployeeSelect";

interface EmployeeFormData {
  // Personal
  firstName: string;
  lastName: string;
  displayName: string;
  gender: string;
  marital: string;
  birthdate: Date | undefined;
  email: string;
  mobile: string;
  // Identity
  nationality: string;
  citizenID: string;
  passport: string;
  // Work
  departmentID: string;
  position: string;
  supervisorID: string;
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
    marital: "",
    birthdate: undefined,
    email: "",
    mobile: "",
    nationality: "",
    citizenID: "",
    passport: "",
    departmentID: "",
    position: "",
    supervisorID: "",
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
  const [departments, setDepartments] = useState<{ _id: string; name: string; }[]>([]);
  const [showCreateDepartment, setShowCreateDepartment] = useState(false);

  // Load departments on mount
  useEffect(() => {
    getAllDepartmentsAction().then(setDepartments);
  }, []);

  const handleInput = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear invalid state when user fills the field
    if (value && value.trim()) {
      setInvalidFields((prev) => {
        const next = new Set(prev);
        next.delete(field);
        return next;
      });
    }
  };

  const handleDate = (field: keyof EmployeeFormData, date: Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: date }));
  };

  // First name, name (displayName), email and mobile are required.
  const requiredFields = ["firstName", "displayName", "email", "mobile"] as const;

  // Mobile must contain digits only (e.g. 0888849991).
  const MOBILE_PATTERN = /^\d+$/;

  const validate = (): boolean => {
    const invalid = new Set<string>();

    requiredFields.forEach((field) => {
      const value = formData[field];
      if (!value || (typeof value === "string" && !value.trim())) {
        invalid.add(field);
      }
    });

    // Mobile format check (only when present, to avoid duplicate messaging on empty).
    if (formData.mobile.trim() && !MOBILE_PATTERN.test(formData.mobile.trim())) {
      invalid.add("mobile");
    }

    if (invalid.size > 0) {
      setInvalidFields(invalid);
      // All required fields live on the Personal tab.
      setActiveTab("personal");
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
        name: formData.displayName,
        email: formData.email,
        firstname: formData.firstName || undefined,
        lastname: formData.lastName || undefined,
        gender: (formData.gender as GenderType) || undefined,
        marital: (formData.marital as MaritalStatus) || undefined,
        birthdate: formData.birthdate ? transformToDateUTC(formData.birthdate) : undefined,
        mobile: formData.mobile || undefined,
        nationality: formData.nationality || undefined,
        citizenID: formData.citizenID || undefined,
        passport: formData.passport || undefined,
        departmentID: formData.departmentID || undefined,
        position: formData.position || undefined,
        supervisorID: formData.supervisorID || undefined,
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

  const personalHasError = invalidFields.has("firstName") || invalidFields.has("displayName") || invalidFields.has("email") || invalidFields.has("mobile");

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
              <TabsTrigger value="personal" className={personalHasError ? "data-[state=active]:text-destructive" : ""}>
                Personal
              </TabsTrigger>
              <TabsTrigger value="work">
                Work
              </TabsTrigger>
            </TabsList>

            {/* ── Personal Tab ── */}
            <TabsContent value="personal" className="space-y-8 pt-4">

              <FormSection title="Personal Information">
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

                  <FormField label="Gender">
                    <Select
                      value={formData.gender}
                      onValueChange={(v) => {
                        if (v) handleInput("gender", v);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" className={"min-w-36"} />
                      </SelectTrigger>
                      <SelectContent>
                        {GENDER_TYPES.map((g) => (
                          <SelectItem key={g} value={g}>{g}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Marital Status">
                    <Select
                      value={formData.marital}
                      onValueChange={(v) => {
                        if (v) handleInput("marital", v);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select marital status" className={"min-w-36"} />
                      </SelectTrigger>
                      <SelectContent>
                        {MARITAL_STATUS.map((m) => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Birthdate">
                    <DatePicker
                      date={formData.birthdate}
                      onChange={(d) => handleDate("birthdate", d)}
                      placeholder="Select birthday"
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

                  <FormField label="Mobile" required invalid={invalidFields.has("mobile")}>
                    <Input
                      type="tel"
                      inputMode="numeric"
                      placeholder="0888849991"
                      aria-invalid={invalidFields.has("mobile")}
                      value={formData.mobile}
                      onChange={(e) => handleInput("mobile", e.target.value.replace(/\D/g, ""))}
                    />
                  </FormField>
                </div>
              </FormSection>

              <FormSection title="Identification">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Nationality">
                    <Input
                      placeholder="Nationality"
                      value={formData.nationality}
                      onChange={(e) => handleInput("nationality", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Citizen ID">
                    <Input
                      placeholder="Citizen ID"
                      value={formData.citizenID}
                      onChange={(e) => handleInput("citizenID", e.target.value)}
                    />
                  </FormField>

                  <div className="md:col-span-2">
                    <FormField label="Passport">
                      <Input
                        placeholder="Passport number"
                        value={formData.passport}
                        onChange={(e) => handleInput("passport", e.target.value)}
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
                      placeholder="Postal code"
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
            <TabsContent value="work" className="space-y-8 pt-4">

              <FormSection title="Work Information">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Position">
                    <Input
                      value={formData.position}
                      onChange={(e) => handleInput("position", e.target.value)}
                      placeholder="Position"
                    />
                  </FormField>

                  <FormField label="Joining Date">
                    <DatePicker
                      date={formData.joiningDate}
                      onChange={(d) => handleDate("joiningDate", d)}
                      placeholder="Select joining date"
                      className="w-full md:w-36"
                    />
                  </FormField>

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

                  <FormField label="Supervisor">
                    <EmployeeSelect
                      value={formData.supervisorID}
                      placeholder="Select supervisor"
                      onChange={(id) => handleInput("supervisorID", id)}
                      className="min-w-32"
                    />
                  </FormField>
                </div>
              </FormSection>

            </TabsContent>
          </Tabs>
        </div>
      </PageContent>

      <NewDepartmentDialog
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
