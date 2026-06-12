"use client";

import { useState, type ReactNode } from "react";
import { Mail, Phone, Smartphone, Tag, X, Network } from "lucide-react";
import { PageContainer } from "@/components/core/page-container";
import { PageContent } from "@/components/core/page-content";
import { FormSection } from "@/components/common/form-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/**
 * Static mockup of the Employee Detail page (no UI actions).
 * Mirrors the Odoo-style layout but avoids avatars/photos.
 *
 * Field mapping to our schema:
 * - Name / Email / Mobile  → PersonalProfiles (name, email, mobile)
 * - Department             → EmployeeProfiles.departmentID (resolved name)
 * - Job Position           → EmployeeProfiles.position
 * - Manager                → EmployeeProfiles.managerID (resolved name)
 * Fields not in schema yet (mocked): Work Phone, Job Title, Work Address, Work Location.
 */

const TABS = ["Work", "Resume", "Personal", "Payroll", "Settings"] as const;

export default function SampleEmployeeDetailPage() {
  const [activeTab, setActiveTab] = useState<string>("work");

  return (
    <PageContainer>
      <PageContent>
        <div className="mx-auto max-w-5xl p-4 md:p-8">
          {/* ── Header ── */}
          <header className="flex flex-col gap-4 border-b border-border pb-6">
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground text-balance">
                Michael Williams
              </h1>

              <div className="flex flex-col gap-1.5 text-sm">
                <ContactLine icon={<Mail className="size-4" />}>
                  williams@mycompany.example.com
                </ContactLine>
                <ContactLine icon={<Phone className="size-4" />}>
                  (555)-768-6230
                </ContactLine>
                <ContactLine icon={<Smartphone className="size-4" />}>
                  (555)-768-6235
                </ContactLine>

                <div className="mt-1 flex items-center gap-2">
                  <Tag className="size-4 text-muted-foreground" />
                  <TagChip label="Employee" />
                  <TagChip label="Demo" />
                </div>
              </div>
            </div>
          </header>

          {/* ── Tabs ── */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4 w-full gap-6">
            <TabsList variant="line" className="w-full justify-start overflow-x-auto border-b border-border">
              {TABS.map((tab) => (
                <TabsTrigger key={tab} value={tab.toLowerCase()}>
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* ── Work tab content ── */}
            <TabsContent value="work">
              <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
                {/* Left column */}
                <div className="space-y-8">
                  <FormSection title="Work">
                    <DetailRow label="Department" value="Administration" />
                    <DetailRow label="Job Position" value="Chief Executive Officer" />
                    <DetailRow label="Job Title" value="Chief Executive Officer" />
                    <DetailRow label="Manager" value={null} />
                  </FormSection>

                  <FormSection title="Location">
                    <DetailRow
                      label="Work Address"
                      value={
                        <span className="block">
                          Performa
                          <br />
                          Thailand
                        </span>
                      }
                    />
                    <DetailRow
                      label="Work Location"
                      value={null}
                      placeholder="e.g. Building 2, Remote, etc."
                    />
                  </FormSection>

                  <FormSection title="Usual Work Location">
                    <p className="py-1 text-sm text-muted-foreground">
                      No usual work location set.
                    </p>
                  </FormSection>
                </div>

                {/* Right column — Organization Chart */}
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-border pb-2">
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Organization Chart
                    </h2>
                    <span className="flex items-center gap-1 text-xs font-medium text-primary">
                      <Network className="size-3.5" />
                      Full Chart
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-0">
                    {/* Manager on top — blank placeholder when none */}
                    <OrgBox name={null} role="Manager" />

                    <OrgConnector />

                    {/* Current employee */}
                    <OrgBox name="Michael Williams" role="Chief Executive Officer" current />

                    <OrgConnector />

                    {/* Direct reports — grid wraps cleanly for many reports */}
                    <div className="grid w-full grid-cols-2 gap-3">
                      <OrgBox name="Emma Granger" role="Consultant" />
                      <OrgBox name="Simon Jones" role="Experienced Developer" />
                      <OrgBox name="Olivia Brown" role="UX Designer" />
                      <OrgBox name="Liam Smith" role="QA Engineer" />
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* ── Other tabs (placeholder content) ── */}
            {TABS.filter((tab) => tab !== "Work").map((tab) => (
              <TabsContent key={tab} value={tab.toLowerCase()}>
                <p className="py-8 text-sm text-muted-foreground">
                  {tab} content goes here.
                </p>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </PageContent>
    </PageContainer>
  );
}

/* ── Local presentational helpers ── */

function ContactLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-foreground">
      <span className="text-muted-foreground">{icon}</span>
      <span>{children}</span>
    </div>
  );
}

function TagChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
      {label}
      <X className="size-3 text-muted-foreground" />
    </span>
  );
}

function DetailRow({
  label,
  value,
  placeholder,
}: {
  label: string;
  value: ReactNode | null;
  placeholder?: string;
}) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-3 text-sm">
      <span className="font-medium text-foreground">{label}</span>
      {value ? (
        <span className="text-foreground">{value}</span>
      ) : (
        <span className="text-muted-foreground">{placeholder ?? "—"}</span>
      )}
    </div>
  );
}

function OrgConnector() {
  return <div className="h-5 w-px bg-border" aria-hidden="true" />;
}

function OrgBox({
  name,
  role,
  current,
}: {
  name: string | null;
  role: string;
  current?: boolean;
}) {
  const empty = !name;
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col items-center rounded-md border px-4 py-2 text-center",
        current
          ? "border-primary bg-accent/40"
          : empty
            ? "border-dashed border-border bg-transparent"
            : "border-border bg-card"
      )}
    >
      {empty ? (
        <p className="text-sm font-medium text-muted-foreground">{role}</p>
      ) : (
        <>
          <p
            className={cn(
              "truncate text-sm font-semibold",
              current ? "text-foreground" : "text-primary"
            )}
          >
            {name}
          </p>
          <p className="truncate text-xs text-muted-foreground">{role}</p>
        </>
      )}
    </div>
  );
}
