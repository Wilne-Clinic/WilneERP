"use client";

import { useState } from "react";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TabType = "personal" | "contact" | "work" | "compensation" | "settings";

export default function SampleNewEmployeePage() {
  const [activeTab, setActiveTab] = useState<TabType>("personal");

  const tabs: { id: TabType; label: string }[] = [
    { id: "personal", label: "Personal" },
    { id: "contact", label: "Contact" },
    { id: "work", label: "Work" },
    { id: "compensation", label: "Compensation" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">New Employee Form Mock</h1>
          <p className="text-sm text-muted-foreground">
            Tabbed form structure with compensation, salary, holidays allowance
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-border mb-6 flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                activeTab === tab.id
                  ? "border-b-2 border-primary text-foreground"
                  : "text-muted-foreground hover:text-foreground border-b-2 border-transparent"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Personal Tab */}
          {activeTab === "personal" && (
            <>
              <FormSection title="Personal Information">
                <FormField label="First Name" required>
                  <Input placeholder="John" />
                </FormField>
                <FormField label="Last Name">
                  <Input placeholder="Doe" />
                </FormField>
                <FormField label="Name">
                  <Input placeholder="John Doe (auto-generated)" disabled />
                </FormField>
                <FormField label="Gender">
                  <Input placeholder="Select: Male, Female, Other" />
                </FormField>
                <FormField label="Birthdate">
                  <Input type="date" />
                </FormField>
              </FormSection>

              <FormSection title="Official Document">
                <FormField label="Document Type">
                  <Input placeholder="Select: ID Card, Passport" />
                </FormField>
                <FormField label="Document ID" required>
                  <Input placeholder="123456789" />
                </FormField>
                <FormField label="Document Expiry">
                  <Input type="date" />
                </FormField>
              </FormSection>
            </>
          )}

          {/* Contact Tab */}
          {activeTab === "contact" && (
            <>
              <FormSection title="Contact Information">
                <FormField label="Email" required>
                  <Input type="email" placeholder="john@example.com" />
                </FormField>
                <FormField label="Mobile">
                  <Input placeholder="+1 (555) 000-0000" />
                </FormField>
              </FormSection>

              <FormSection title="Address">
                <FormField label="Street">
                  <Input placeholder="123 Main St" />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                  <FormField label="City">
                    <Input placeholder="New York" />
                  </FormField>
                  <FormField label="State">
                    <Input placeholder="NY" />
                  </FormField>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField label="Postal Code">
                    <Input placeholder="10001" />
                  </FormField>
                  <FormField label="Country">
                    <Input placeholder="United States" />
                  </FormField>
                </div>
              </FormSection>
            </>
          )}

          {/* Work Tab */}
          {activeTab === "work" && (
            <FormSection title="Work Information">
              <FormField label="Department">
                <Input placeholder="Select: HR, Engineering, Sales..." />
              </FormField>
              <FormField label="Position">
                <Input placeholder="e.g., Senior Developer" />
              </FormField>
              <FormField label="Joining Date">
                <Input type="date" />
              </FormField>
              <FormField label="Manager">
                <Input placeholder="Select manager from list" />
              </FormField>
            </FormSection>
          )}

          {/* Compensation Tab */}
          {activeTab === "compensation" && (
            <>
              <FormSection title="Salary & Compensation">
                <FormField label="Base Salary">
                  <Input type="number" placeholder="0.00" />
                </FormField>
                <FormField label="Currency">
                  <Input placeholder="Select: USD, THB, etc." />
                </FormField>
                <FormField label="Salary Frequency">
                  <Input placeholder="Select: Monthly, Bi-weekly, etc." />
                </FormField>
              </FormSection>

              <FormSection title="Allowances">
                <FormField label="Housing Allowance">
                  <Input type="number" placeholder="0.00" />
                </FormField>
                <FormField label="Transport Allowance">
                  <Input type="number" placeholder="0.00" />
                </FormField>
                <FormField label="Other Allowance">
                  <Input type="number" placeholder="0.00" />
                </FormField>
              </FormSection>

              <FormSection title="Holidays & Leave">
                <FormField label="Annual Leave (Days)">
                  <Input type="number" placeholder="20" />
                </FormField>
                <FormField label="Sick Leave (Days)">
                  <Input type="number" placeholder="10" />
                </FormField>
                <FormField label="Unpaid Leave (Days)">
                  <Input type="number" placeholder="0" />
                </FormField>
              </FormSection>
            </>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <FormSection title="Settings">
              <p className="text-sm text-muted-foreground py-4">
                Additional settings will be available here.
              </p>
            </FormSection>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex gap-2 mt-8 justify-end">
          <Button variant="outline">Cancel</Button>
          <Button>Save Employee</Button>
        </div>
      </div>
    </div>
  );
}
