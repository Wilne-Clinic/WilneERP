"use client";

import * as React from "react";
import {
  CaretLeft as ChevronLeft,
  CaretRight as ChevronRight,
  Envelope as Mail,
  Phone,
  DeviceMobile as Smartphone,
  IdentificationCard as IdCard,
  X,
  MagnifyingGlass as Search,
  Paperclip,
  Users,
  Gear as Settings2,
  Plus,
  ChatText as MessageSquare,
  Note as StickyNote,
  Pulse as ActivityIcon,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Mock data shaped to IEmployeeProfile                                */
/* ------------------------------------------------------------------ */

const employee = {
  name: "Emma Granger",
  officialID: "1-2345-67890-12-3",
  officialDocumentType: "National ID",
  officialDocumentExpiry: "Dec 31, 2030",
  jobTitle: "Consultant",
  department: "Research & Development",
  manager: "Michael Williams",
  email: "granger@mycompany.example.com",
  mobile: "(555)-768-6235",
  phone: "(555)-768-6230",
  gender: "Female",
  birthdate: "Apr 12, 1992",
  tags: ["Consultant", "Demo"],
  status: "ACTIVE" as const,
  address: {
    street: "128 Performa Tower, Sukhumvit 21",
    city: "Bangkok",
    state: "Watthana",
    postal: "10110",
    country: "Thailand",
  },
};

const TABS = ["Work", "Personal", "Document", "Status"] as const;
type Tab = (typeof TABS)[number];

/* ------------------------------------------------------------------ */
/* Small presentational helpers                                        */
/* ------------------------------------------------------------------ */

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:gap-4">
      <dt className="w-40 shrink-0 text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm text-foreground">{children}</dd>
    </div>
  );
}

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-1 border-b border-border pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {children}
    </h3>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function EmployeeFormSample() {
  const [tab, setTab] = React.useState<Tab>("Work");

  return (
    <div className="min-h-screen bg-muted/30">
      {/* ---- App bar (module menu + utility cluster) ---- */}
      <header className="flex h-12 items-center gap-6 border-b border-border bg-card px-4">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded bg-primary text-[11px] font-bold text-primary-foreground">
            HR
          </span>
          <span className="font-heading text-sm font-semibold text-foreground">
            Employees
          </span>
        </div>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          {["Employees", "Departments", "Learning", "Reporting", "Configuration"].map(
            (m, i) => (
              <a
                key={m}
                href="#"
                className={cn(
                  "hover:text-foreground",
                  i === 0 && "font-medium text-foreground",
                )}
              >
                {m}
              </a>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-xs text-muted-foreground">
          <span className="rounded bg-destructive px-2 py-1 font-medium text-destructive-foreground">
            Pending Activation
          </span>
          <span className="hidden sm:inline">Performa</span>
          <span className="grid h-6 w-6 place-items-center rounded bg-primary text-[11px] font-bold text-primary-foreground">
            T
          </span>
        </div>
      </header>

      {/* ---- Control bar (New + breadcrumb + pager) ---- */}
      <div className="flex h-12 items-center gap-3 border-b border-border bg-card px-4">
        <button className="rounded bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90">
          New
        </button>
        <nav className="flex items-center gap-1 text-sm">
          <a href="#" className="text-primary hover:underline">
            Employees
          </a>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium text-foreground">{employee.name}</span>
          <Settings2 className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
        </nav>
        <div className="ml-auto flex items-center gap-3 text-sm text-muted-foreground">
          <span>1 / 3</span>
          <div className="flex items-center">
            <button className="grid h-7 w-7 place-items-center rounded border border-border hover:bg-muted">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="grid h-7 w-7 place-items-center rounded border border-l-0 border-border hover:bg-muted">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ---- Body: form (left) + chatter (right) ---- */}
      <div className="flex flex-col lg:flex-row">
        {/* FORM */}
        <main className="flex-1 p-4 md:p-6">
          {/* action row */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button className="rounded bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90">
              Create User
            </button>
            <button className="rounded border border-border bg-card px-3 py-1.5 text-sm text-foreground hover:bg-muted">
              Launch Plan
            </button>
            <div className="ml-auto flex items-center gap-2">
              <button className="grid h-8 w-8 place-items-center rounded border border-border bg-card hover:bg-muted">
                <Plus className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-5 md:p-6">
            {/* header: avatar + identity */}
            <div className="flex flex-col gap-5 sm:flex-row">
              <div
                className="grid h-28 w-28 shrink-0 place-items-center rounded-lg bg-primary/10 text-3xl font-bold text-primary"
                aria-hidden="true"
              >
                {employee.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>

              <div className="min-w-0 flex-1">
                <h1 className="font-heading text-2xl font-bold text-foreground">
                  {employee.name}
                </h1>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {employee.jobTitle} · {employee.department}
                </p>

                <div className="mt-3 flex flex-col gap-1.5 text-sm text-foreground">
                  <span className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {employee.email}
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    {employee.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-muted-foreground" />
                    {employee.mobile}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {employee.tags.map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                    >
                      {t}
                      <X className="h-3 w-3" />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* tabs */}
            <div className="mt-6 border-b border-border">
              <div className="flex gap-6">
                {TABS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={cn(
                      "-mb-px border-b-2 pb-2 text-sm font-medium transition-colors",
                      tab === t
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* tab body */}
            <div className="mt-5 grid gap-8 lg:grid-cols-2">
              {tab === "Work" && (
                <>
                  <div>
                    <GroupHeading>Work</GroupHeading>
                    <dl>
                      <FieldRow label="Department">{employee.department}</FieldRow>
                      <FieldRow label="Job Title">{employee.jobTitle}</FieldRow>
                      <FieldRow label="Manager">
                        <span className="flex items-center gap-2">
                          <span className="grid h-6 w-6 place-items-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">
                            MW
                          </span>
                          {employee.manager}
                        </span>
                      </FieldRow>
                    </dl>
                  </div>
                  <div>
                    <GroupHeading>Location</GroupHeading>
                    <dl>
                      <FieldRow label="Work Address">
                        {employee.address.street}
                        <br />
                        {employee.address.city}, {employee.address.country}
                      </FieldRow>
                      <FieldRow label="Work Location">Performa Tower</FieldRow>
                    </dl>
                  </div>
                </>
              )}

              {tab === "Personal" && (
                <>
                  <div>
                    <GroupHeading>Personal</GroupHeading>
                    <dl>
                      <FieldRow label="Gender">{employee.gender}</FieldRow>
                      <FieldRow label="Birthdate">{employee.birthdate}</FieldRow>
                    </dl>
                  </div>
                  <div>
                    <GroupHeading>Home Address</GroupHeading>
                    <dl>
                      <FieldRow label="Street">{employee.address.street}</FieldRow>
                      <FieldRow label="City">{employee.address.city}</FieldRow>
                      <FieldRow label="State">{employee.address.state}</FieldRow>
                      <FieldRow label="Postal">{employee.address.postal}</FieldRow>
                      <FieldRow label="Country">{employee.address.country}</FieldRow>
                    </dl>
                  </div>
                </>
              )}

              {tab === "Document" && (
                <div>
                  <GroupHeading>Official Document</GroupHeading>
                  <dl>
                    <FieldRow label="Document Type">
                      <span className="flex items-center gap-2">
                        <IdCard className="h-4 w-4 text-muted-foreground" />
                        {employee.officialDocumentType}
                      </span>
                    </FieldRow>
                    <FieldRow label="Document No.">{employee.officialID}</FieldRow>
                    <FieldRow label="Expiry">{employee.officialDocumentExpiry}</FieldRow>
                  </dl>
                </div>
              )}

              {tab === "Status" && (
                <div>
                  <GroupHeading>Employment Status</GroupHeading>
                  <dl>
                    <FieldRow label="Status">
                      <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">
                        Active
                      </span>
                    </FieldRow>
                  </dl>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* CHATTER */}
        <aside className="border-t border-border bg-muted/20 p-4 lg:w-96 lg:border-l lg:border-t-0">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded border border-border bg-card px-2.5 py-1.5 text-sm text-foreground hover:bg-muted">
              <MessageSquare className="h-4 w-4" /> Send message
            </button>
            <button className="flex items-center gap-1.5 rounded border border-border bg-card px-2.5 py-1.5 text-sm text-foreground hover:bg-muted">
              <StickyNote className="h-4 w-4" /> Log note
            </button>
            <button className="grid h-8 w-8 place-items-center rounded border border-border bg-card hover:bg-muted">
              <ActivityIcon className="h-4 w-4 text-muted-foreground" />
            </button>
            <div className="ml-auto flex items-center gap-1 text-muted-foreground">
              <Search className="h-4 w-4" />
              <Paperclip className="h-4 w-4" />
              <span className="flex items-center gap-0.5 text-xs">
                <Users className="h-4 w-4" />1
              </span>
            </div>
          </div>

          <div className="my-4 text-center text-xs text-muted-foreground">Today</div>

          <ul className="flex flex-col gap-4">
            {[
              {
                who: "tpanitte@gmail.com",
                time: "12:19 PM",
                msg: "Congratulations! May I recommend you set up an onboarding plan?",
              },
              {
                who: "tpanitte@gmail.com",
                time: "12:19 PM",
                msg: "Employee created",
              },
            ].map((m, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                  T
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{m.who}</span> {m.time}
                  </p>
                  <p className="text-sm text-foreground">{m.msg}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
