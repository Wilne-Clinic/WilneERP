"use client";

import { forwardRef, useImperativeHandle, useState } from "react";
import { MailIcon, PlusIcon, SmartphoneIcon } from "lucide-react";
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
import { toUTCDateString, transformToUTCDate } from "@/lib/dt";
import { updateEmployeeAction } from "@/features/hr/actions/updateEmployeeAction";
import { createEmployeeAction } from "@/features/hr/actions/createEmployeeAction";
import { type IDepartment } from "@/features/hr/actions/getAllDepartmentsAction";
import { useDepartments } from "@/features/hr/hooks/useHrData";
import { NewDepartmentDialog } from "@/features/hr/components/NewDepartmentDialog";
import { EmployeeSelect } from "./EmployeeSelect";
import { OrganizationChart } from "./OrganizationChart";
import { Workdays } from "./Workdays";
import {
  EmployeeStatus,
  EMPLOYEE_STATUSES,
  PayCyclesType,
  PAY_CYCLES,
  EmploymentType,
  EMPLOYMENT_TYPES,
  IEmployeeProfile,
  DayOfWeek,
  WorkingHours,
} from "@/services/HR/projections/EmployeeProfiles/schema";
import {
  GenderType,
  MaritalStatus,
  GENDER_TYPES,
  MARITAL_STATUS,
  IPersonalProfile,
} from "@/services/HR/projections/PersonalProfiles/schema";
import { DEFAULT_TIMEZONE } from "@/components/common/timezone-select";

export interface IEmployeeFormHandle {
  save: () => Promise<void>;
  reset: () => void;
  getData: () => IEmployeeFormData;
}

interface IEmployeesDetailProps {
  mode?: "create" | "edit";
  employee?: IEmployeeProfile;
  personal?: IPersonalProfile;
  onSaved?: () => void;
  onChanged?: () => void;
}

export interface IEmployeeFormData {
  name: string;
  email: string;
  mobile: string;
  status: EmployeeStatus;
  position: string;
  departmentID: string;
  managerID: string;
  employmentType: EmploymentType | "";
  rate: string;
  cycle: PayCyclesType | "";
  contractStart: Date | undefined;
  contractEnd: Date | undefined;
  annualLeaveAllowance: string;
  sickLeaveAllowance: string;
  restdays: string;
  timezone: number;
  officeHours: Partial<Record<DayOfWeek, WorkingHours>>;
  firstname: string;
  lastname: string;
  birthdate: Date | undefined;
  gender: GenderType | "";
  marital: MaritalStatus | "";
  nationality: string;
  citizenID: string;
  passport: string;
  personalEmail: string;
  personalMobile: string;
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
}

export const buildInitialData = (
  employee?: IEmployeeProfile,
  personal?: IPersonalProfile,
): IEmployeeFormData => ({
  name: employee?.name ?? "",
  email: employee?.email ?? "",
  mobile: employee?.mobile ?? "",
  status: employee?.status ?? "Draft",
  position: employee?.position ?? "",
  departmentID: employee?.departmentID ?? "",
  managerID: employee?.managerID ?? "",
  employmentType: employee?.compensation?.contact.type ?? "",
  rate: employee?.compensation ? String(employee.compensation.contact.rate) : "",
  cycle: employee?.compensation?.contact.cycle ?? "",
  contractStart: employee?.compensation?.contact.start ? new Date(employee.compensation.contact.start) : undefined,
  contractEnd: employee?.compensation?.contact.end ? new Date(employee.compensation.contact.end) : undefined,
  annualLeaveAllowance: employee?.compensation ? String(employee.compensation.leaves.annualLeaveAllowance) : "",
  sickLeaveAllowance: employee?.compensation ? String(employee.compensation.leaves.sickLeaveAllowance) : "",
  restdays: employee?.compensation ? String(employee.compensation.leaves.restdays) : "",
  timezone: employee?.timezone ?? DEFAULT_TIMEZONE,
  officeHours: employee?.officeHours ?? {},
  firstname: personal?.firstname ?? "",
  lastname: personal?.lastname ?? "",
  birthdate: personal?.birthdate ? new Date(personal.birthdate) : undefined,
  gender: personal?.gender ?? "",
  marital: personal?.marital ?? "",
  nationality: personal?.nationality ?? "",
  citizenID: personal?.citizenID ?? "",
  passport: personal?.passport ?? "",
  personalEmail: personal?.personalEmail ?? "",
  personalMobile: personal?.personalMobile ?? "",
  street: personal?.address?.street ?? "",
  city: personal?.address?.city ?? "",
  state: personal?.address?.state ?? "",
  postal: personal?.address?.postal ?? "",
  country: personal?.address?.country ?? "",
});

export type SerializedEmployeeData = Record<keyof IEmployeeFormData, string | number>;

// Deterministic JSON with recursively sorted keys, so object fields (officeHours)
// compare equal regardless of key insertion order during dirty-checking.
const stableStringify = (value: unknown): string => {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "";
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  const entries = Object.keys(value as Record<string, unknown>)
    .sort()
    .map((k) => `${JSON.stringify(k)}:${stableStringify((value as Record<string, unknown>)[k])}`);
  return `{${entries.join(",")}}`;
};

export const serializeEmployeeData = (data: IEmployeeFormData): SerializedEmployeeData => {
  const serialized = {} as SerializedEmployeeData;

  Object.keys(data).forEach((key) => {
    const field = key as keyof IEmployeeFormData;
    const value = data[field];

    if (value instanceof Date) {
      serialized[field] = toUTCDateString(value);
    } else if (value !== null && typeof value === "object") {
      serialized[field] = stableStringify(value);
    } else {
      serialized[field] = value ?? "";
    }
  });

  return serialized;
};

const MOBILE_PATTERN = /^\d+$/;

export const EmployeeDetail = forwardRef<IEmployeeFormHandle, IEmployeesDetailProps>(({ mode = "edit", employee, personal, onSaved, onChanged }, ref) => {
  const [formData, setFormData] = useState<IEmployeeFormData>(() => buildInitialData(employee, personal));
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState("work");
  const [showCreateDepartment, setShowCreateDepartment] = useState(false);
  const { departments, mutate: mutateDepartments } = useDepartments();

  const handleInput = (field: keyof IEmployeeFormData, value: string) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      return next;
    });
    onChanged?.();

    if (value.trim()) {
      setInvalidFields((prev) => {
        const next = new Set(prev);
        next.delete(field);
        return next;
      });
    }
  };

  const handleDate = (field: keyof IEmployeeFormData, date: Date | undefined) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: date };
      return next;
    });
    onChanged?.();
  };

  const handleWorkdaysChange = (next: {
    officeHours: Partial<Record<DayOfWeek, WorkingHours>>;
    timezone: number;
  }) => {
    setFormData((prev) => ({
      ...prev,
      officeHours: next.officeHours,
      timezone: next.timezone,
    }));
    onChanged?.();
  };

  const validate = (): boolean => {
    const invalid = new Set<string>();
    if (!formData.name.trim()) invalid.add("name");
    if (formData.mobile.trim() && !MOBILE_PATTERN.test(formData.mobile.trim())) invalid.add("mobile");

    setInvalidFields(invalid);
    return invalid.size === 0;
  };

  const save = async () => {
    if (!validate()) {
      return;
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

    const rate = Number(formData.rate);
    const annual = Number(formData.annualLeaveAllowance);
    const sick = Number(formData.sickLeaveAllowance);
    const restdays = Number(formData.restdays);

    // Compensation now nests contract details and leave entitlements together.
    const compensation =
      formData.rate.trim() &&
        !Number.isNaN(rate) &&
        formData.cycle &&
        formData.employmentType &&
        formData.contractStart
        ? {
          contact: {
            type: formData.employmentType as EmploymentType,
            rate,
            cycle: formData.cycle as PayCyclesType,
            start: transformToUTCDate(formData.contractStart),
            end: formData.contractEnd ? transformToUTCDate(formData.contractEnd) : undefined,
          },
          leaves: {
            annualLeaveAllowance: Number.isNaN(annual) ? 0 : annual,
            sickLeaveAllowance: Number.isNaN(sick) ? 0 : sick,
            restdays: Number.isNaN(restdays) ? 0 : restdays,
          },
        }
        : undefined;

    const params = {
      name: formData.name,
      email: formData.email || undefined,
      mobile: formData.mobile || undefined,
      status: formData.status,
      position: formData.position || undefined,
      departmentID: formData.departmentID || undefined,
      managerID: formData.managerID || undefined,
      timezone: formData.timezone ?? DEFAULT_TIMEZONE,
      officeHours: formData.officeHours,
      compensation,
      firstname: formData.firstname || undefined,
      lastname: formData.lastname || undefined,
      birthdate: formData.birthdate ? transformToUTCDate(formData.birthdate) : undefined,
      gender: (formData.gender as GenderType) || undefined,
      marital: (formData.marital as MaritalStatus) || undefined,
      nationality: formData.nationality || undefined,
      citizenID: formData.citizenID || undefined,
      passport: formData.passport || undefined,
      personalEmail: formData.personalEmail || undefined,
      personalMobile: formData.personalMobile || undefined,
      address,
    };

    const result =
      mode === "create"
        ? await createEmployeeAction(params)
        : await updateEmployeeAction({ _id: employee!._id, ...params });

    if (result.success) {
      onSaved?.();
    } else {
      console.error(`[v0] Failed to ${mode} employee`);
    }
  };

  const reset = () => {
    const baseline = buildInitialData(employee, personal);
    setFormData(baseline);
    onChanged?.();
    setInvalidFields(new Set());
    setActiveTab("work");
  };

  useImperativeHandle(ref, () => ({
    save,
    reset,
    getData: () => formData,
  }), [formData]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      save();
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      <div className="flex flex-col gap-3.5 px-4 md:px-8 pb-2">
        <TextInput
          name="name"
          className="text-2xl font-semibold tracking-tight text-foreground text-balance w-full md:w-124"
          placeholder="Name"
          aria-invalid={invalidFields.has("name")}
          value={formData.name}
          onChange={(e) => handleInput("name", e.target.value)}
        />
        <div className="flex flex-col gap-2 text-sm">
          <TextInput
            icon={<MailIcon className="size-4" />}
            type="email"
            name="email"
            className="w-80 md:w-100"
            placeholder="Email Address"
            aria-invalid={invalidFields.has("email")}
            value={formData.email}
            onChange={(e) => handleInput("email", e.target.value)}
          />
          <TextInput
            icon={<SmartphoneIcon className="size-4" />}
            inputMode="numeric"
            name="mobile"
            className="w-80 md:w-100"
            placeholder="Mobile Number"
            aria-invalid={invalidFields.has("mobile")}
            value={formData.mobile}
            onChange={(e) => handleInput("mobile", e.target.value.replace(/\D/g, ""))}
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4 w-full gap-6">
        <TabsList variant="line" className="w-full justify-start border-b border-border">
          <TabsTrigger value="work">Work</TabsTrigger>
          <TabsTrigger value="compensation">Compensation</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
        </TabsList>

        {/* ── Work Tab ── */}
        <TabsContent value="work" className="px-6">
          <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
            {/* Left column: Work Information + Workdays */}
            <div className="flex flex-col gap-8">
              <FormSection title="Work Information">
                <div className="grid grid-cols-1 gap-4">
                  <FormField label="Position">
                    <Input
                      name="position"
                      placeholder="Position"
                      value={formData.position}
                      onChange={(e) => handleInput("position", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Status">
                    <Select value={formData.status} onValueChange={(v) => v && handleInput("status", v)}>
                      <SelectTrigger>
                        <SelectValue
                          className="w-32"
                          placeholder="Select status"
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYEE_STATUSES.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                        <SelectValue
                          className="min-w-36"
                          placeholder="Select department"
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept._id} value={dept._id}>{dept.name}</SelectItem>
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
                      excludeID={employee ? [employee._id] : []}
                      onChange={(id) => handleInput("managerID", id)}
                      className="min-w-36"
                    />
                  </FormField>
                </div>
              </FormSection>

              <Workdays
                officeHours={formData.officeHours}
                timezone={formData.timezone}
                onChange={handleWorkdaysChange}
              />
            </div>

            {/* Organization chart */}
            <OrganizationChart
              employeeID={employee?._id}
              name={formData.name}
              position={formData.position}
              managerID={formData.managerID}
            />
          </div>
        </TabsContent>

        {/* ── Compensation Tab ── */}
        <TabsContent value="compensation" className="space-y-8 px-6">
          <FormSection title="Compensation">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <FormField label="Employment Type">
                  <Select
                    value={formData.employmentType}
                    onValueChange={(v) => v && handleInput("employmentType", v)}
                  >
                    <SelectTrigger>
                      <SelectValue
                        className="min-w-36"
                        placeholder="Select type"
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {EMPLOYMENT_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>

              <FormField label="Pay Cycle">
                <Select value={formData.cycle} onValueChange={(v) => v && handleInput("cycle", v)}>
                  <SelectTrigger>
                    <SelectValue
                      className="min-w-36"
                      placeholder="Select cycle"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {PAY_CYCLES.map((cyc) => (
                      <SelectItem key={cyc} value={cyc}>{cyc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Pay Rate">
                <Input
                  name="rate"
                  type="number"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={formData.rate}
                  onChange={(e) => handleInput("rate", e.target.value)}
                />
              </FormField>

              <FormField label="Contract Start">
                <DatePicker
                  date={formData.contractStart}
                  onChange={(d) => handleDate("contractStart", d)}
                  placeholder="Start date"
                  className="w-36"
                />
              </FormField>

              <FormField label="Contract End">
                <DatePicker
                  date={formData.contractEnd}
                  onChange={(d) => handleDate("contractEnd", d)}
                  placeholder="Indefinite"
                  className="w-36"
                />
              </FormField>
            </div>
          </FormSection>

          <FormSection title="Leave Allowances">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField label="Annual Leave">
                <Input
                  name="annualLeaveAllowance"
                  type="number"
                  inputMode="numeric"
                  placeholder="0"
                  value={formData.annualLeaveAllowance}
                  onChange={(e) => handleInput("annualLeaveAllowance", e.target.value)}
                />
              </FormField>

              <FormField label="Sick Leave">
                <Input
                  name="sickLeaveAllowance"
                  type="number"
                  inputMode="numeric"
                  placeholder="0"
                  value={formData.sickLeaveAllowance}
                  onChange={(e) => handleInput("sickLeaveAllowance", e.target.value)}
                />
              </FormField>

              <FormField label="Rest Days">
                <Input
                  name="restdays"
                  type="number"
                  inputMode="numeric"
                  placeholder="0"
                  value={formData.restdays}
                  onChange={(e) => handleInput("restdays", e.target.value)}
                />
              </FormField>
            </div>
          </FormSection>
        </TabsContent>

        {/* ── Personal Tab ── */}
        <TabsContent value="personal" className="space-y-8 px-6">
          <FormSection title="Personal Information">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField label="First Name">
                <Input
                  name="firstname"
                  placeholder="First name"
                  value={formData.firstname}
                  onChange={(e) => handleInput("firstname", e.target.value)}
                />
              </FormField>

              <FormField label="Last Name">
                <Input
                  name="lastname"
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
                      <SelectItem key={g} value={g}>{g}</SelectItem>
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

              <FormField label="Personal Email">
                <Input
                  name="personalEmail"
                  type="email"
                  placeholder="Personal email"
                  value={formData.personalEmail}
                  onChange={(e) => handleInput("personalEmail", e.target.value)}
                />
              </FormField>

              <FormField label="Personal Mobile">
                <Input
                  name="personalMobile"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Personal mobile"
                  value={formData.personalMobile}
                  onChange={(e) => handleInput("personalMobile", e.target.value.replace(/\D/g, ""))}
                />
              </FormField>
            </div>
          </FormSection>

          <FormSection title="Identification">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField label="Nationality">
                <Input
                  name="nationality"
                  placeholder="Nationality"
                  value={formData.nationality}
                  onChange={(e) => handleInput("nationality", e.target.value)}
                />
              </FormField>

              <FormField label="Citizen ID">
                <Input
                  name="citizenID"
                  placeholder="Citizen ID"
                  value={formData.citizenID}
                  onChange={(e) => handleInput("citizenID", e.target.value)}
                />
              </FormField>

              <FormField label="Passport">
                <Input
                  name="passport"
                  placeholder="Passport number"
                  value={formData.passport}
                  onChange={(e) => handleInput("passport", e.target.value)}
                />
              </FormField>
            </div>
          </FormSection>

          <FormSection title="Address">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <FormField label="Street">
                  <Input
                    name="street"
                    placeholder="Street address"
                    value={formData.street}
                    onChange={(e) => handleInput("street", e.target.value)}
                  />
                </FormField>
              </div>

              <FormField label="City">
                <Input
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => handleInput("city", e.target.value)}
                />
              </FormField>

              <FormField label="State / Province">
                <Input
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={(e) => handleInput("state", e.target.value)}
                />
              </FormField>

              <FormField label="Postal Code">
                <Input
                  name="postal"
                  placeholder="Postal code"
                  value={formData.postal}
                  onChange={(e) => handleInput("postal", e.target.value)}
                />
              </FormField>

              <FormField label="Country">
                <Input
                  name="country"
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
                mutateDepartments(
                  (prev) => [...(prev ?? []), newDept as IDepartment],
                  { revalidate: false },
                );
                handleInput("departmentID", newDept._id);
              }}
      />
    </div>
  );
});

EmployeeDetail.displayName = "EmployeeDetail";
