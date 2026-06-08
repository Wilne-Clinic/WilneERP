"use client";

import type { ReactNode } from "react";
import { Mail, Phone, Smartphone, Tag, X, Network } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Static mockup of the Employee Detail page (no UI actions).
 * Mirrors the Odoo-style layout but avoids avatars/photos.
 *
 * Field mapping to our schema:
 * - Name / Email / Mobile  → PersonalProfiles (name, email, mobile)
 * - Department             → EmployeeProfiles.departmentID (resolved name)
 * - Job Position           → EmployeeProfiles.position
 * - Manager                → EmployeeProfiles.supervisorID (resolved name)
 * Fields not in schema yet (mocked): Work Phone, Job Title, Work Address, Work Location.
 */

const TABS = ["Work", "Resume", "Personal", "Payroll", "Settings"] as const;

export default function SampleEmployeeDetailPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl p-4 md:p-8">
        {/* ── Header ── */}
        <header className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-start md:justify-between">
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

        {/* ── Tabs (visual only) ── */}
        <nav className="mt-4 flex gap-1 overflow-x-auto border-b border-border">
          {TABS.map((tab, i) => (
            <span
              key={tab}
              className={cn(
                "whitespace-nowrap border-b-2 px-4 py-2 text-sm font-medium",
                i === 0
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground"
              )}
            >
              {tab}
            </span>
          ))}
        </nav>

        {/* ── Work tab content ── */}
        <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {/* Left column */}
          <div className="space-y-8">
            <Section title="Work">
              <DetailRow label="Department" value="Administration" />
              <DetailRow label="Job Position" value="Chief Executive Officer" />
              <DetailRow label="Job Title" value="Chief Executive Officer" />
              <DetailRow label="Manager" value={null} />
            </Section>

            <Section title="Location">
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
            </Section>

            <Section title="Usual Work Location">
              <p className="py-1 text-sm text-muted-foreground">
                No usual work location set.
              </p>
            </Section>
          </div>

          {/* Right column — Organization Chart */}
          <div>
            <div className="mb-3 flex items-center justify-between border-b border-border pb-2">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground">
                Organization Chart
              </h2>
              <span className="flex items-center gap-1 text-xs font-medium text-primary">
                <Network className="size-3.5" />
                Full Chart
              </span>
            </div>

            <OrgNode name="Michael Williams" role="Chief Executive Officer" count={2} root />
            <div className="ml-4 border-l border-border pl-4">
              <OrgNode name="Emma Granger" role="Consultant" />
              <OrgNode name="Simon Jones" role="Experienced Developer" />
            </div>
          </div>
        </div>
      </div>
    </div>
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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 border-b border-border pb-2 text-xs font-semibold uppercase tracking-wide text-foreground">
        {title}
      </h2>
      <div className="space-y-2.5">{children}</div>
    </section>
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

function OrgNode({
  name,
  role,
  count,
  root,
}: {
  name: string;
  role: string;
  count?: number;
  root?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 py-2",
        root && "rounded-md border border-primary/40 bg-accent/40 px-3"
      )}
    >
      <div className="min-w-0">
        <p className={cn("truncate text-sm font-semibold", root ? "text-foreground" : "text-primary")}>
          {name}
        </p>
        <p className="truncate text-xs text-muted-foreground">{role}</p>
      </div>
      {typeof count === "number" && (
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
          {count}
        </span>
      )}
    </div>
  );
}
