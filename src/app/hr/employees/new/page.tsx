"use client";

import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/core/page-container";
import { toCommon } from "@/lib/i18n/toCommon";
import { PageContent } from "@/components/core/page-content";

interface EmployeeFormData {
  firstName: string;
  lastName: string;
  displayName: string;
  gender: string;
  birthdate: Date | null;
  documentType: string;
  documentID: string;
  documentExpiry: Date | null;
  email: string;
  mobile: string;
  street: string;
  city: string;
  state: string;
  postal: string;
  country: string;
  departmentID: string;
  position: string;
  joiningDate: Date | null;
}

function DatePicker({
  date,
  onChange,
  placeholder = "Pick a date",
}: {
  date: Date | null;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger>
        <Button
          variant="outline"
          className={cn(
            "h-7 w-full justify-start text-left font-normal text-sm",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="mr-2 size-4" />
          {date ? date.toLocaleDateString() : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date || undefined}
          onSelect={onChange}
          disabled={(date) =>
            date > new Date() || date < new Date("1900-01-01")
          }
        />
      </PopoverContent>
    </Popover>
  );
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
    birthdate: null,
    documentType: "",
    documentID: "",
    documentExpiry: null,
    email: "",
    mobile: "",
    street: "",
    city: "",
    state: "",
    postal: "",
    country: "",
    departmentID: "",
    position: "",
    joiningDate: null,
  });

  const handleInputChange = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDateChange = (
    field: keyof EmployeeFormData,
    date: Date | undefined
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: date || null,
    }));
  };

  const handleSelectChange = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    console.log("[v0] Save employee:", formData);
    // TODO: Implement save logic with validation in Step 2
  };

  const handleDiscard = () => {
    router.push("/hr/employees");
  };

  const handleBack = () => {
    router.push("/hr/employees");
  };

  return (
    <PageContainer>
      <PageEditBar
        title={t("title")}
        subtitle={c.actions.new()}
        isSaving={false}
        onBack={handleBack}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
      <PageContent>
        <div className="mx-auto max-w-3xl p-4">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="work">Work</TabsTrigger>
            </TabsList>

            {/* Personal Tab */}
            <TabsContent value="personal" className="space-y-10 pt-8">
              <FormSection title="Personal Information">
                <div className="space-y-4">
                  <FormField label="First Name" required>
                    <Input
                      type="text"
                      placeholder="e.g. John"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                    />
                  </FormField>

                  <FormField label="Last Name">
                    <Input
                      type="text"
                      placeholder="e.g. Doe"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                    />
                  </FormField>

                  <FormField label="Display Name" required>
                    <Input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={formData.displayName}
                      onChange={(e) =>
                        handleInputChange("displayName", e.target.value)
                      }
                    />
                  </FormField>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <FormField label="Gender">
                        <Select
                          value={formData.gender}
                          onValueChange={(value) =>
                            handleSelectChange("gender", value)
                          }
                        >
                          <SelectTrigger className="h-7">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="MALE">Male</SelectItem>
                            <SelectItem value="FEMALE">Female</SelectItem>
                            <SelectItem value="OTHER">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormField>
                    </div>

                    <div>
                      <FormField label="Birthdate" required>
                        <DatePicker
                          date={formData.birthdate}
                          onChange={(date) =>
                            handleDateChange("birthdate", date)
                          }
                          placeholder="Pick birthdate"
                        />
                      </FormField>
                    </div>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Official Document">
                <div className="space-y-4">
                  <FormField label="Document Type" required>
                    <Select
                      value={formData.documentType}
                      onValueChange={(value) =>
                        handleSelectChange("documentType", value)
                      }
                    >
                      <SelectTrigger className="h-7">
                        <SelectValue placeholder="Select document type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ID_CARD">ID Card</SelectItem>
                        <SelectItem value="PASSPORT">Passport</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Document ID" required>
                    <Input
                      type="text"
                      placeholder="e.g. 1234567890123"
                      value={formData.documentID}
                      onChange={(e) =>
                        handleInputChange("documentID", e.target.value)
                      }
                    />
                  </FormField>

                  <FormField label="Expiry Date" required>
                    <DatePicker
                      date={formData.documentExpiry}
                      onChange={(date) =>
                        handleDateChange("documentExpiry", date)
                      }
                      placeholder="Pick expiry date"
                    />
                  </FormField>
                </div>
              </FormSection>
            </TabsContent>

            {/* Contact Tab */}
            <TabsContent value="contact" className="space-y-8">
              <FormSection title="Contact Information">
                <div className="space-y-4">
                  <FormField label="Email" required>
                    <Input
                      type="email"
                      placeholder="e.g. john.doe@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Mobile">
                    <Input
                      type="tel"
                      placeholder="e.g. +66 812 345 678"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange("mobile", e.target.value)}
                    />
                  </FormField>
                </div>
              </FormSection>

              <FormSection title="Address">
                <div className="space-y-4">
                  <FormField label="Street">
                    <Input
                      type="text"
                      placeholder="e.g. 123 Main Street"
                      value={formData.street}
                      onChange={(e) => handleInputChange("street", e.target.value)}
                    />
                  </FormField>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="City">
                      <Input
                        type="text"
                        placeholder="e.g. Bangkok"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                      />
                    </FormField>
                    <FormField label="State/Province">
                      <Input
                        type="text"
                        placeholder="e.g. Bangkok"
                        value={formData.state}
                        onChange={(e) => handleInputChange("state", e.target.value)}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Postal Code">
                      <Input
                        type="text"
                        placeholder="e.g. 10110"
                        value={formData.postal}
                        onChange={(e) => handleInputChange("postal", e.target.value)}
                      />
                    </FormField>
                    <FormField label="Country">
                      <Input
                        type="text"
                        placeholder="e.g. Thailand"
                        value={formData.country}
                        onChange={(e) =>
                          handleInputChange("country", e.target.value)
                        }
                      />
                    </FormField>
                  </div>
                </div>
              </FormSection>
            </TabsContent>

            {/* Work Tab */}
            <TabsContent value="work" className="space-y-8">
              <FormSection title="Work Information">
                <div className="space-y-4">
                  <FormField label="Department">
                    <Select
                      value={formData.departmentID}
                      onValueChange={(value) =>
                        handleSelectChange("departmentID", value)
                      }
                    >
                      <SelectTrigger className="h-7">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dept-1">Administration</SelectItem>
                        <SelectItem value="dept-2">Management</SelectItem>
                        <SelectItem value="dept-3">
                          Research &amp; Development
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Position">
                    <Input
                      type="text"
                      placeholder="e.g. Software Engineer"
                      value={formData.position}
                      onChange={(e) =>
                        handleInputChange("position", e.target.value)
                      }
                    />
                  </FormField>

                  <FormField label="Joining Date">
                    <DatePicker
                      date={formData.joiningDate}
                      onChange={(date) =>
                        handleDateChange("joiningDate", date)
                      }
                      placeholder="Pick joining date"
                    />
                  </FormField>
                </div>
              </FormSection>
            </TabsContent>
          </Tabs>
        </div>
      </PageContent>
    </PageContainer>
  );
}
