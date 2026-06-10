"use client";

import { useState, useEffect, type RefObject } from "react";
import { MailIcon, PlusIcon, SmartphoneIcon } from "lucide-react";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import {
  IPersonalProfile,
  GENDER_TYPES,
  MARITAL_STATUS,
  GenderType,
  MaritalStatus,
} from "@/services/HR/projections/PersonalProfiles/schema";
import { TextInput } from "@/components/ui/text-input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/common/date-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { transformToDateUTC } from "@/lib/dt";
import { getAllDepartmentsAction } from "@/features/hr/actions/getAllDepartmentsAction";
import { NewDepartmentDialog } from "./NewDepartmentDialog";
import { EmployeeSelect } from "./EmployeeSelect";

const TABS = ["Work", "Personal"] as const;

export interface EmployeeFormHandle {
  save: () => Promise<boolean>;
  reset: () => void;
}

interface EmployeesDetailProps {
  employee: IEmployeeProfile;
  personal: IPersonalProfile;
  formRef: RefObject<EmployeeFormHandle | null>;
  onSaveStart?: () => void;
  onSaveEnd?: () => void;
}

interface EmployeeFormData {
  // Header / identity
  displayName: string;
  email: string;
  mobile: string;
  // Personal
  firstName: string;
  lastName: string;
  gender: string;
  marital: string;
  birthdate: Date | undefined;
  // Identification
  nationality: string;
  citizenID: string;
  passport: string;
  // Work
  departmentID: string;
  position: string;
  managerID: string;
  joiningDate: Date | undefined;
  // Address
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
}

const toFormData = (
  employee: IEmployeeProfile,
  personal: IPersonalProfile,
): EmployeeFormData => ({
  displayName: employee.name,
  email: employee.email,
  mobile: employee.mobile ?? "",
  firstName: personal.firstname ?? "",
  lastName: personal.lastname ?? "",
  gender: personal.gender ?? "",
  marital: personal.marital ?? "",
  birthdate: personal.birthdate ? new Date(personal.birthdate) : undefined,
  nationality: personal.nationality ?? "",
  citizenID: personal.citizenID ?? "",
  passport: personal.passport ?? "",
  departmentID: employee.departmentID ?? "",
  position: employee.position ?? "",
  managerID: employee.managerID ?? "",
  joiningDate: employee.joiningDate ? new Date(employee.joiningDate) : undefined,
  street: personal.address?.street ?? "",
  city: personal.address?.city ?? "",
  state: personal.address?.state ?? "",
  postal: personal.address?.postal ?? "",
  country: personal.address?.country ?? "",
});

export function EmployeesDetail({
  employee,
  personal,
  formRef,
  onSaveStart,
  onSaveEnd,
}: EmployeesDetailProps) {
  const t = toTranslations("hr").pages("employees");
  const [activeTab, setActiveTab] = useState<string>("work");
  const [formData, setFormData] = useState<EmployeeFormData>(() =>
    toFormData(employee, personal),
  );
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const [departments, setDepartments] = useState<{ _id: string; name: string }[]>([]);
  const [showCreateDepartment, setShowCreateDepartment] = useState(false);

  // Load departments on mount
  useEffect(() => {
    getAllDepartmentsAction().then(setDepartments);
  }, []);

  const handleInput = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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

  // Display name, email and mobile are required.
  const requiredFields = ["displayName", "email", "mobile"] as const;
  const MOBILE_PATTERN = /^\d+$/;

  const validate = (): boolean => {
    const invalid = new Set<string>();

    requiredFields.forEach((field) => {
      const value = formData[field];
      if (!value || (typeof value === "string" && !value.trim())) {
        invalid.add(field);
      }
    });

    if (formData.mobile.trim() && !MOBILE_PATTERN.test(formData.mobile.trim())) {
      invalid.add("mobile");
    }

    setInvalidFields(invalid);
    return invalid.size === 0;
  };

  // Expose save/reset to the parent (PageEditBar) via the shared ref pattern.
  formRef.current = {
    save: async () => {
      if (!validate()) {
        return false;
      }

      onSaveStart?.();
      try {
        // Build address object (undefined if all fields empty)
        const address =
          formData.street || formData.city || formData.state || formData.postal || formData.country
            ? {
                street: formData.street,
                city: formData.city,
                state: formData.state,
                postal: formData.postal,
                country: formData.country,
              }
            : undefined;

        // TODO: wire to updateEmployeeAction once the UpdateEmployee command/event exists.
        const payload = {
          _id: employee._id,
          name: formData.displayName,
          email: formData.email,
          mobile: formData.mobile || undefined,
          firstname: formData.firstName || undefined,
          lastname: formData.lastName || undefined,
          gender: (formData.gender as GenderType) || undefined,
          marital: (formData.marital as MaritalStatus) || undefined,
          birthdate: formData.birthdate ? transformToDateUTC(formData.birthdate) : undefined,
          nationality: formData.nationality || undefined,
          citizenID: formData.citizenID || undefined,
          passport: formData.passport || undefined,
          departmentID: formData.departmentID || undefined,
          position: formData.position || undefined,
          managerID: formData.managerID || undefined,
          joiningDate: formData.joiningDate ? transformToDateUTC(formData.joiningDate) : undefined,
          address,
        };
        console.log("[v0] update employee payload (stub):", payload);

        return true;
      } finally {
        onSaveEnd?.();
      }
    },
    reset: () => {
      setFormData(toFormData(employee, personal));
      setInvalidFields(new Set());
    },
  };

  const workHasError = false;
  const personalHasError =
    invalidFields.has("displayName") || invalidFields.has("email") || invalidFields.has("mobile");

  return (
    <div>
      <div className="flex flex-col gap-3 px-4 md:px-8 pb-2">
        <TextInput
          className="text-2xl font-semibold tracking-tight text-foreground text-balance w-90"
          placeholder="Display Name"
          aria-invalid={invalidFields.has("displayName")}
          value={formData.displayName}
          onChange={(e) => handleInput("displayName", e.target.value)}
        />
        <div className="flex flex-col gap-1.5 text-sm">
          <TextInput
            type="email"
            icon={<MailIcon className="size-4" />}
            placeholder="Email Address"
            aria-invalid={invalidFields.has("email")}
            value={formData.email}
            onChange={(e) => handleInput("email", e.target.value)}
          />
          <TextInput
            type="tel"
            inputMode="numeric"
            icon={<SmartphoneIcon className="size-4" />}
            placeholder="Mobile Number"
            aria-invalid={invalidFields.has("mobile")}
            value={formData.mobile}
            onChange={(e) => handleInput("mobile", e.target.value.replace(/\D/g, ""))}
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4 w-full gap-6">
        <TabsList variant="line" className="w-full justify-start border-b border-border px-4 md:px-8">
          {TABS.map((tab) => {
            const value = tab.toLowerCase();
            const hasError = value === "personal" ? personalHasError : workHasError;
            return (
              <TabsTrigger
                key={tab}
                value={value}
                className={hasError ? "data-[state=active]:text-destructive text-destructive" : ""}
              >
                {tab}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* ── Work Tab ── */}
        <TabsContent value="work" className="space-y-8 px-6 md:px-8">
          <FormSection title="Work Information">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField label="Position">
                <Input
                  placeholder="Position"
                  value={formData.position}
                  onChange={(e) => handleInput("position", e.target.value)}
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
                        <PlusIcon className="size-3" />
                        New
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Manager">
                <EmployeeSelect
                  value={formData.managerID}
                  placeholder="Select manager"
                  excludeID={[employee._id]}
                  onChange={(id) => handleInput("managerID", id)}
                  className="min-w-32"
                />
              </FormField>
            </div>
          </FormSection>
        </TabsContent>

        {/* ── Personal Tab ── */}
        <TabsContent value="personal" className="space-y-8 px-6 md:px-8">
          <FormSection title="Personal Information">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField label="First Name">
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

              <FormField label="Gender">
                <Select
                  value={formData.gender}
                  onValueChange={(v) => {
                    if (v) handleInput("gender", v);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" className="min-w-36" />
                  </SelectTrigger>
                  <SelectContent>
                    {GENDER_TYPES.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g}
                      </SelectItem>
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
                    <SelectValue placeholder="Select marital status" className="min-w-36" />
                  </SelectTrigger>
                  <SelectContent>
                    {MARITAL_STATUS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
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
      </Tabs>

      <NewDepartmentDialog
        open={showCreateDepartment}
        onOpenChange={setShowCreateDepartment}
        onCreated={(newDept) => {
          setDepartments((prev) => [...prev, newDept]);
          handleInput("departmentID", newDept._id);
        }}
      />
    </div>
  );
}
