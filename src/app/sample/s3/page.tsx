"use client";

import { useMemo, useState } from "react";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  GearSixIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  SquaresFourIcon,
  ListIcon,
  XIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
  IdentificationCardIcon,
  MapPinIcon,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

type EmployeeStatus = "ACTIVE" | "PROBATION" | "SUSPENDED" | "TERMINATED";

interface EmployeeRow {
  _id: string;
  officialID: string;
  officialDocumentType: string;
  name: string;
  gender: string;
  email: string;
  mobile: string | null;
  address: { city: string; country: string } | null;
  status: EmployeeStatus;
}

// Static sample data shaped like IEmployeeProfile (mock only — no service call).
const EMPLOYEES: EmployeeRow[] = [
  { _id: "1", officialID: "P1234567", officialDocumentType: "Passport", name: "Jane Doe", gender: "Female", email: "jane.doe@wilne.clinic", mobile: "+44 7700 900123", address: { city: "London", country: "United Kingdom" }, status: "ACTIVE" },
  { _id: "2", officialID: "N0099221", officialDocumentType: "National ID", name: "Marcus Adeyemi", gender: "Male", email: "marcus.a@wilne.clinic", mobile: "+44 7700 900456", address: { city: "Manchester", country: "United Kingdom" }, status: "PROBATION" },
  { _id: "3", officialID: "P7781234", officialDocumentType: "Passport", name: "Priya Nair", gender: "Female", email: "priya.nair@wilne.clinic", mobile: "+44 7700 900789", address: { city: "Birmingham", country: "United Kingdom" }, status: "ACTIVE" },
  { _id: "4", officialID: "DL552310", officialDocumentType: "Driver's License", name: "Tom Becker", gender: "Male", email: "tom.becker@wilne.clinic", mobile: null, address: null, status: "SUSPENDED" },
  { _id: "5", officialID: "P3320981", officialDocumentType: "Passport", name: "Sofia Rossi", gender: "Female", email: "sofia.rossi@wilne.clinic", mobile: "+44 7700 900222", address: { city: "Leeds", country: "United Kingdom" }, status: "ACTIVE" },
  { _id: "6", officialID: "N0451122", officialDocumentType: "National ID", name: "David Okonkwo", gender: "Male", email: "david.o@wilne.clinic", mobile: "+44 7700 900333", address: { city: "Bristol", country: "United Kingdom" }, status: "PROBATION" },
  { _id: "7", officialID: "P9912003", officialDocumentType: "Passport", name: "Aisha Khan", gender: "Female", email: "aisha.khan@wilne.clinic", mobile: "+44 7700 900444", address: { city: "Glasgow", country: "United Kingdom" }, status: "ACTIVE" },
  { _id: "8", officialID: "DL778120", officialDocumentType: "Driver's License", name: "Liam Murphy", gender: "Male", email: "liam.murphy@wilne.clinic", mobile: "+44 7700 900555", address: { city: "Liverpool", country: "United Kingdom" }, status: "TERMINATED" },
];

const STATUS_STYLES: Record<EmployeeStatus, string> = {
  ACTIVE: "bg-success/10 text-success",
  PROBATION: "bg-warning/15 text-warning",
  SUSPENDED: "bg-muted text-muted-foreground",
  TERMINATED: "bg-danger/10 text-danger",
};

const STATUS_LABEL: Record<EmployeeStatus, string> = {
  ACTIVE: "Active",
  PROBATION: "Probation",
  SUSPENDED: "Suspended",
  TERMINATED: "Terminated",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function StatusBadge({ status }: { status: EmployeeStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        STATUS_STYLES[status],
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

type ViewMode = "kanban" | "list";

export default function EmployeesS3MockPage() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("kanban");
  // Demonstrates the Odoo faceted search chip; static for this mock.
  const [showFacet, setShowFacet] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === "") return EMPLOYEES;
    return EMPLOYEES.filter(
      (emp) =>
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.officialID.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      {/* ───────────────── Control bar (Odoo-style) ───────────────── */}
      <div className="sticky top-0 z-10 flex flex-col gap-3 border-b border-border bg-background px-4 py-3 md:flex-row md:items-center md:gap-4 md:px-6">
        {/* Left: New + title + gear */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            <PlusIcon className="h-4 w-4" weight="bold" />
            New
          </button>
          <div className="flex items-center gap-1.5">
            <h1 className="font-heading text-lg font-semibold text-foreground">Employees</h1>
            <GearSixIcon className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Center: faceted search */}
        <div className="min-w-0 flex-1 md:px-4">
          <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 focus-within:ring-2 focus-within:ring-ring/40">
            <MagnifyingGlassIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
            {showFacet && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                My Team
                <button
                  type="button"
                  onClick={() => setShowFacet(false)}
                  aria-label="Remove filter"
                  className="rounded-full hover:bg-primary/20"
                >
                  <XIcon className="h-3 w-3" weight="bold" />
                </button>
              </span>
            )}
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search…"
              aria-label="Search employees"
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <CaretDownIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        </div>

        {/* Right: pager + view switcher */}
        <div className="flex items-center justify-between gap-3 md:justify-end">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span className="tabular-nums">1-{filtered.length}</span>
            <span>/</span>
            <span className="tabular-nums">{filtered.length}</span>
            <div className="ml-1 flex items-center">
              <button
                type="button"
                aria-label="Previous page"
                className="rounded p-1 text-muted-foreground/60 hover:bg-muted"
              >
                <CaretLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next page"
                className="rounded p-1 text-muted-foreground/60 hover:bg-muted"
              >
                <CaretRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center overflow-hidden rounded-md border border-border">
            <button
              type="button"
              onClick={() => setView("kanban")}
              aria-label="Kanban view"
              aria-pressed={view === "kanban"}
              className={cn(
                "flex h-8 w-9 items-center justify-center transition-colors",
                view === "kanban"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted",
              )}
            >
              <SquaresFourIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={cn(
                "flex h-8 w-9 items-center justify-center border-l border-border transition-colors",
                view === "list"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted",
              )}
            >
              <ListIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ───────────────── Content ───────────────── */}
      <div className="flex-1 p-4 md:p-6">
        {view === "kanban" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((emp) => (
              <article
                key={emp._id}
                className="group relative flex flex-col gap-3 overflow-hidden rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md"
              >
                {/* faded watermark initial, echoing Odoo */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-3 select-none font-heading text-7xl font-bold text-muted/60"
                >
                  {emp.name[0]}
                </span>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {initials(emp.name)}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-medium text-primary">{emp.name}</span>
                      <span className="text-xs text-muted-foreground">{emp.gender}</span>
                    </div>
                  </div>
                  <StatusBadge status={emp.status} />
                </div>
                <div className="relative z-[1] flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <IdentificationCardIcon className="h-4 w-4 shrink-0" />
                    {emp.officialDocumentType} · {emp.officialID}
                  </span>
                  <span className="flex items-center gap-2">
                    <EnvelopeSimpleIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{emp.email}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <PhoneIcon className="h-4 w-4 shrink-0" />
                    {emp.mobile ?? "—"}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPinIcon className="h-4 w-4 shrink-0" />
                    {emp.address ? `${emp.address.city}, ${emp.address.country}` : "—"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Employee</th>
                    <th className="px-4 py-3 font-medium">Document</th>
                    <th className="px-4 py-3 font-medium">Gender</th>
                    <th className="px-4 py-3 font-medium">Mobile</th>
                    <th className="px-4 py-3 font-medium">Location</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((emp) => (
                    <tr
                      key={emp._id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                    >
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                            {initials(emp.name)}
                          </span>
                          <div className="flex flex-col">
                            <span className="font-medium text-foreground">{emp.name}</span>
                            <span className="text-xs text-muted-foreground">{emp.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex flex-col">
                          <span className="text-foreground">{emp.officialDocumentType}</span>
                          <span className="text-xs text-muted-foreground">{emp.officialID}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground">{emp.gender}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{emp.mobile ?? "—"}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">
                        {emp.address ? `${emp.address.city}, ${emp.address.country}` : "—"}
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusBadge status={emp.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <p className="rounded-lg border border-border bg-card px-4 py-12 text-center text-sm text-muted-foreground">
            No employees match your search.
          </p>
        )}
      </div>
    </div>
  );
}
