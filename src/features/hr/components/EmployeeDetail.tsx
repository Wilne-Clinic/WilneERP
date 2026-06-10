"use client";

import { forwardRef, useImperativeHandle, useMemo, useState, useEffect } from "react";
import { MailIcon, Plus, SmartphoneIcon } from "lucide-react";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import {
  EMPLOYEE_STATUSES,
  EmployeeStatus,
  IEmployeeProfile,
  PAY_CYCLES,
  PayCyclesType,
} from "@/services/HR/projections/EmployeeProfiles/schema";
import {
  GENDER_TYPES,
  GenderType,
  IPersonalProfile,
  MARITAL_STATUS,
  MaritalStatus,
} from "@/services/HR/projections/PersonalProfiles/schema";
import { TextInput } from "@/components/ui/text-input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/common/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { transformToDateUTC } from "@/lib/dt";
import { updateEmployeeAction } from "@/features/hr/actions/updateEmployeeAction";
import { getAllDepartmentsAction } from "@/features/hr/actions/getAllDepartmentsAction";
import { NewDepartmentDialog } from "./NewDepartmentDialog";
import { EmployeeSelect } from "./EmployeeSelect";

const TABS = ["Work", "Compensation", "Personal"] as const;

// Imperative handle the container's PageEditBar drives.
export type EmployeeFormHandle = {
  save: () => Promise<boolean>;
  reset: () => void;
};

interface EmployeeFormData {
  // Header / employee
  name: string;
  email: string;
  mobile: string;
  status: EmployeeStatus;
  // Work
  position: string;
  departmentID: string;
  managerID: string;
  joiningDate: Date | undefined;
  // Compensation
  rate: string;
  cycle: string;
  annualLeaveAllowance: string;
  sickLeaveAllowance: string;
  // Personal
  firstname: string;
  lastname: string;
  gender: string;
  marital: string;
  birthdate: Date | undefined;
  nationality: string;
  citizenID: string;
  passport: string;
  // Address
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
}

const toFormData = (employee: IEmployeeProfile, personal: IPersonalProfile): EmployeeFormData => ({
  name: employee.name ?? "",
  email: employee.email ?? "",
  mobile: employee.mobile ?? "",
  status: employee.status,
  position: employee.position ?? "",
  departmentID: employee.departmentID ?? "",
  managerID: employee.managerID ?? "",
  joiningDate: employee.joiningDate ? new Date(employee.joiningDate) : undefined,
  rate: employee.compensation ? String(employee.compensation.rate) : "",
  cycle: employee.compensation?.cycle ?? "",
  annualLeaveAllowance: employee.leaveAllowances ? String(employee.leaveAllowances.annualLeaveAllowance) : "",
  sickLeaveAllowance: employee.leaveAllowances ? String(employee.leaveAllowances.sickLeaveAllowance) : "",
  firstname: personal.firstname ?? "",
  lastname: personal.lastname ?? "",
  gender: personal.gender ?? "",
  marital: personal.marital ?? "",
  birthdate: personal.birthdate ? new Date(personal.birthdate) : undefined,
  nationality: personal.nationality ?? "",
  citizenID: personal.citizenID ?? "",
  passport: personal.passport ?? "",
  street: personal.address?.street ?? "",
  city: personal.address?.city ?? "",
  state: personal.address?.state ?? "",
  postal: personal.address?.postal ?? "",
  country: personal.address?.country ?? "",
});

interface EmployeesDetailProps {
  employee: IEmployeeProfile;
  personal: IPersonalProfile;
  onSaved?: () => void;
}

export const EmployeesDetail = forwardRef<EmployeeFormHandle, EmployeesDetailProps>(
  function EmployeesDetail({ employee, personal, onSaved }, ref) {
    const t = toTranslations("hr").pages("employees");
    const c = toCommon();

    const initial = useMemo(() => toFormData(employee, personal), [employee, personal]);
    const [formData, setFormData] = useState<EmployeeFormData>(initial);
    const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
    const [activeTab, setActiveTab] = useState<string>("work");
    const [departments, setDepartments] = useState<{ _id: string; name: string }[]>([]);
    const [showCreateDepartment, setShowCreateDepartment] = useState(false);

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

    // Name, email and mobile are required (mobile digits only).
    const MOBILE_PATTERN = /^\d+$/;

    const validate = (): boolean => {
      const invalid = new Set<string>();
      (["name", "email", "mobile"] as const).forEach((field) => {
        if (!formData[field] || !formData[field].toString().trim()) {
          invalid.add(field);
        }
      });
      if (formData.mobile.trim() && !MOBILE_PATTERN.test(formData.mobile.trim())) {
        invalid.add("mobile");
      }
      setInvalidFields(invalid);
      return invalid.size === 0;
    };

    useImperativeHandle(ref, () => ({
      save: async () => {
        if (!validate()) {
          // All required fields live in the header, which is always visible.
          return false;
        }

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

        const compensation =
          formData.rate.trim() && formData.cycle
            ? { rate: Number(formData.rate), cycle: formData.cycle as PayCyclesType }
            : undefined;

        const leaveAllowances =
          formData.annualLeaveAllowance.trim() || formData.sickLeaveAllowance.trim()
            ? {
                annualLeaveAllowance: Number(formData.annualLeaveAllowance) || 0,
                sickLeaveAllowance: Number(formData.sickLeaveAllowance) || 0,
              }
            : undefined;

        const result = await updateEmployeeAction({
          _id: employee._id,
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          status: formData.status,
          position: formData.position || undefined,
          departmentID: formData.departmentID || undefined,
          managerID: formData.managerID || undefined,
          joiningDate: formData.joiningDate ? transformToDateUTC(formData.joiningDate) : undefined,
          compensation,
          leaveAllowances,
          firstname: formData.firstname || undefined,
          lastname: formData.lastname || undefined,
          gender: (formData.gender as GenderType) || undefined,
          marital: (formData.marital as MaritalStatus) || undefined,
          birthdate: formData.birthdate ? transformToDateUTC(formData.birthdate) : undefined,
          nationality: formData.nationality || undefined,
          citizenID: formData.citizenID || undefined,
          passport: formData.passport || undefined,
          personalEmail: personal.email || undefined,
          personalMobile: personal.mobile || undefined,
          address,
        });

        if (result.success) {
          onSaved?.();
          return true;
        }
        console.error("Failed to update employee");
        return false;
      },
      reset: () => {
        setFormData(initial);
        setInvalidFields(new Set());
      },
    }));

    return (
      <div>
        <div className="flex flex-col gap-3 px-4 md:px-8 pb-2">
          <TextInput
            className="text-2xl font-semibold tracking-tight text-foreground text-balance w-90"
            placeholder="Employee Name"
            aria-invalid={invalidFields.has("name")}
            value={formData.name}
            onChange={(e) => handleInput("name", e.target.value)}
          />
          <div className="flex flex-col gap-1.5 text-sm">
            <TextInput
              icon={<MailIcon className="size-4" />}
              placeholder="Email Address"
              type="email"
              aria-invalid={invalidFields.has("email")}
              value={formData.email}
              onChange={(e) => handleInput("email", e.target.value)}
            />
            <TextInput
              icon={<SmartphoneIcon className="size-4" />}
              placeholder="Mobile Number"
              inputMode="numeric"
              aria-invalid={invalidFields.has("mobile")}
              value={formData.mobile}
              onChange={(e) => handleInput("mobile", e.target.value.replace(/\D/g, ""))}
            />
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4 w-full gap-6">
          <TabsList variant="line" className="w-full justify-start border-b border-border">
            {TABS.map((tab) => (
              <TabsTrigger key={tab} value={tab.toLowerCase()}>
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* ── Work Tab ── */}
          <TabsContent value="work" className="space-y-8">
            <div className="px-6">
              <FormSection title="Work Information">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Position">
                    <Input
                      placeholder="Position"
                      value={formData.position}
                      onChange={(e) => handleInput("position", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Status">
                    <Select value={formData.status} onValueChange={(v) => v && handleInput("status", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" className="min-w-36" />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYEE_STATUSES.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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

                  <FormField label="Manager">
                    <EmployeeSelect
                      value={formData.managerID}
                      placeholder="Select manager"
                      onChange={(id) => handleInput("managerID", id)}
                      className="min-w-32"
                    />
                  </FormField>
                </div>
              </FormSection>
            </div>
          </TabsContent>

          {/* ── Compensation Tab ── */}
          <TabsContent value="compensation" className="space-y-8">
            <div className="px-6">
              <FormSection title="Compensation">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Rate">
                    <Input
                      type="number"
                      inputMode="decimal"
                      placeholder="0"
                      value={formData.rate}
                      onChange={(e) => handleInput("rate", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Pay Cycle">
                    <Select value={formData.cycle} onValueChange={(v) => v && handleInput("cycle", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select pay cycle" className="min-w-36" />
                      </SelectTrigger>
                      <SelectContent>
                        {PAY_CYCLES.map((cycle) => (
                          <SelectItem key={cycle} value={cycle}>
                            {cycle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>
              </FormSection>

              <FormSection title="Leave Allowances">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Annual Leave (days)">
                    <Input
                      type="number"
                      inputMode="numeric"
                      placeholder="0"
                      value={formData.annualLeaveAllowance}
                      onChange={(e) => handleInput("annualLeaveAllowance", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Sick Leave (days)">
                    <Input
                      type="number"
                      inputMode="numeric"
                      placeholder="0"
                      value={formData.sickLeaveAllowance}
                      onChange={(e) => handleInput("sickLeaveAllowance", e.target.value)}
                    />
                  </FormField>
                </div>
              </FormSection>
            </div>
          </TabsContent>

          {/* ── Personal Tab ── */}
          <TabsContent value="personal" className="space-y-8">
            <div className="px-6 space-y-8">
              <FormSection title="Personal Information">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="First Name">
                    <Input
                      placeholder="First name"
                      value={formData.firstname}
                      onChange={(e) => handleInput("firstname", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Last Name">
                    <Input
                      placeholder="Last name"
                      value={formData.lastname}
                      onChange={(e) => handleInput("lastname", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Gender">
                    <Select value={formData.gender} onValueChange={(v) => v && handleInput("gender", v)}>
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
                    <Select value={formData.marital} onValueChange={(v) => v && handleInput("marital", v)}>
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
            </div>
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
);
