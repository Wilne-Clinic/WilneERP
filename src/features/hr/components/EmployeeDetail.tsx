"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MailIcon, PlusIcon, SmartphoneIcon } from "lucide-react";
import { toCommon } from "@/lib/i18n/toCommon";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IEmployeeProfile } from "@/services/HR/projections/EmployeeProfiles/schema";
import { IPersonalProfile } from "@/services/HR/projections/PersonalProfiles/schema";
import { TextInput } from "@/components/ui/text-input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/common/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmployeeSelect } from "./EmployeeSelect";

const TABS = ["Work", "Compensation", "Personal"] as const;

interface EmployeesDetailProps {
  employee: IEmployeeProfile;
  personal: IPersonalProfile;
}

export function EmployeesDetail({ employee, personal }: EmployeesDetailProps) {
  const t = toTranslations("hr").pages("employees");
  const c = toCommon();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("work");

  return (
    <div>
      <div className="flex flex-col gap-3 px-4 md:px-8 pb-2">
        <TextInput
          className="text-2xl font-semibold tracking-tight text-foreground text-balance w-90"
        />
        <div className="flex flex-col gap-1.5 text-sm">
          <TextInput
            icon={<MailIcon className="size-4" />}
            placeholder="Email Address"
          />
          <TextInput
            icon={<SmartphoneIcon className="size-4" />}
            placeholder="Mobile Number"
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

        <TabsContent value="work">
          <div className="px-6">
            <FormSection title="Work Information">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField label="Position">
                  <Input
                    placeholder="Position"
                  />
                </FormField>
              </div>
            </FormSection>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
