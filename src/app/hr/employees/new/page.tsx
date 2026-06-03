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

interface EmployeeFormData {
  // Personal
  firstName: string;
  lastName: string;
  displayName: string;
  gender: string;
  birthdate: Date | null;
  email: string;
  mobile: string;
  // Official Document
  documentType: string;
  documentID: string;
  documentExpiry: Date | null;
  // Work
  departmentID: string;
  position: string;
  joiningDate: Date | null;
  // Address
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
}

function DatePicker({
  date,
  onChange,
  placeholder = "Pick a date",
  disableFuture = false,
  disablePast = false,
}: {
  date: Date | null;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  disableFuture?: boolean;
  disablePast?: boolean;
}) {
  // Stable reference to "today" to avoid hydration mismatch
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const minDate = useMemo(() => new Date("1900-01-01"), []);

  const isDisabled = (d: Date) => {
    if (disableFuture && d > today) return true;
    if (disablePast && d < today) return true;
    if (d < minDate) return true;
    return false;
  };

  // Format date consistently to avoid locale hydration mismatch
  const formatDate = (d: Date) => {
    return d.toISOString().split("T")[0];
  };

  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          "flex h-9 w-full items-center rounded-md border border-input bg-background px-3 text-left text-sm font-normal transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          !date && "text-muted-foreground"
        )}
      >
        <CalendarIcon className="mr-2 size-4 shrink-0" />
        {date ? formatDate(date) : placeholder}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date || undefined}
          onSelect={onChange}
          disabled={isDisabled}
        />
      </PopoverContent>
    </Popover>
  );
}

export default function NewEmployeePage() {
  const router = useRouter();
  const t = toTranslations("hr").pages("employees");

  const [formData, setFormData] = useState<EmployeeFormData>({
    firstName: "",
    lastName: "",
    displayName: "",
    gender: "",
    birthdate: null,
    email: "",
    mobile: "",
    documentType: "",
    documentID: "",
    documentExpiry: null,
    departmentID: "",
    position: "",
    joiningDate: null,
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
        onBack={() => router.back()}
        onSave={handleSave}
        onDiscard={() => router.push("/hr/employees")}
      />

      <PageContent>
        <div className="mx-auto max-w-3xl p-4 md:p-6">
          <Tabs defaultValue="personal" className="w-full">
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
                      placeholder="e.g. John"
                      value={formData.firstName}
                      onChange={(e) => handleInput("firstName", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Last Name">
                    <Input
                      placeholder="e.g. Doe"
                      value={formData.lastName}
                      onChange={(e) => handleInput("lastName", e.target.value)}
                    />
                  </FormField>

                  {/* Display Name spans full width */}
                  <div className="md:col-span-2">
                    <FormField label="Display Name" required>
                      <Input
                        placeholder="e.g. John Doe"
                        value={formData.displayName}
                        onChange={(e) => handleInput("displayName", e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField label="Gender">
                    <Select
                      value={formData.gender}
                      onValueChange={(v) => handleInput("gender", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MALE">Male</SelectItem>
                        <SelectItem value="FEMALE">Female</SelectItem>
                        <SelectItem value="OTHERS">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Birthdate" required>
                    <DatePicker
                      date={formData.birthdate}
                      onChange={(d) => handleDate("birthdate", d)}
                      placeholder="Pick birthdate"
                      disableFuture
                    />
                  </FormField>

                  <FormField label="Email" required>
                    <Input
                      type="email"
                      placeholder="e.g. john.doe@example.com"
                      value={formData.email}
                      onChange={(e) => handleInput("email", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Mobile">
                    <Input
                      type="tel"
                      placeholder="e.g. +66 812 345 678"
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
                      onValueChange={(v) => handleInput("documentType", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select document type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CITIZEN_ID">Citizen ID</SelectItem>
                        <SelectItem value="PASSPORT">Passport</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Expiry Date" required>
                    <DatePicker
                      date={formData.documentExpiry}
                      onChange={(d) => handleDate("documentExpiry", d)}
                      placeholder="Pick expiry date"
                    />
                  </FormField>

                  <div className="md:col-span-2">
                    <FormField label="Document ID" required>
                      <Input
                        placeholder="e.g. 1234567890123"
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
                        placeholder="e.g. 123 Main Street"
                        value={formData.street}
                        onChange={(e) => handleInput("street", e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField label="City">
                    <Input
                      placeholder="e.g. Bangkok"
                      value={formData.city}
                      onChange={(e) => handleInput("city", e.target.value)}
                    />
                  </FormField>

                  <FormField label="State / Province">
                    <Input
                      placeholder="e.g. Bangkok"
                      value={formData.state}
                      onChange={(e) => handleInput("state", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Postal Code">
                    <Input
                      placeholder="e.g. 10110"
                      value={formData.postal}
                      onChange={(e) => handleInput("postal", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Country">
                    <Input
                      placeholder="e.g. Thailand"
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
                      onValueChange={(v) => handleInput("departmentID", v)}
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
