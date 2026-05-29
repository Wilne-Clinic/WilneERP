"use client";

import { useMemo, useState } from "react";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  UsersIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
  IdentificationCardIcon,
} from "@phosphor-icons/react";

import { PageTitle } from "@/components/PageTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type EmployeeStatus = "ACTIVE" | "PROBATION" | "SUSPENDED" | "TERMINATED";

interface EmployeeRow {
  _id: string;
  officialID: string;
  officialDocumentType: string;
  fName: string;
  lName: string | null;
  name: string;
  gender: string;
  email: string;
  mobile: string | null;
  address: { city: string; country: string } | null;
  status: EmployeeStatus;
}

// Static sample data shaped like IEmployeeProfile (mock only — no service call).
const EMPLOYEES: EmployeeRow[] = [
  {
    _id: "1",
    officialID: "P1234567",
    officialDocumentType: "Passport",
    fName: "Jane",
    lName: "Doe",
    name: "Jane Doe",
    gender: "Female",
    email: "jane.doe@wilne.clinic",
    mobile: "+44 7700 900123",
    address: { city: "London", country: "United Kingdom" },
    status: "ACTIVE",
  },
  {
    _id: "2",
    officialID: "N0099221",
    officialDocumentType: "National ID",
    fName: "Marcus",
    lName: "Adeyemi",
    name: "Marcus Adeyemi",
    gender: "Male",
    email: "marcus.a@wilne.clinic",
    mobile: "+44 7700 900456",
    address: { city: "Manchester", country: "United Kingdom" },
    status: "PROBATION",
  },
  {
    _id: "3",
    officialID: "P7781234",
    officialDocumentType: "Passport",
    fName: "Priya",
    lName: "Nair",
    name: "Priya Nair",
    gender: "Female",
    email: "priya.nair@wilne.clinic",
    mobile: "+44 7700 900789",
    address: { city: "Birmingham", country: "United Kingdom" },
    status: "ACTIVE",
  },
  {
    _id: "4",
    officialID: "DL552310",
    officialDocumentType: "Driver's License",
    fName: "Tom",
    lName: null,
    name: "Tom",
    gender: "Male",
    email: "tom@wilne.clinic",
    mobile: null,
    address: null,
    status: "SUSPENDED",
  },
  {
    _id: "5",
    officialID: "P3320981",
    officialDocumentType: "Passport",
    fName: "Sofia",
    lName: "Rossi",
    name: "Sofia Rossi",
    gender: "Female",
    email: "sofia.rossi@wilne.clinic",
    mobile: "+44 7700 900222",
    address: { city: "Leeds", country: "United Kingdom" },
    status: "ACTIVE",
  },
  {
    _id: "6",
    officialID: "N0451122",
    officialDocumentType: "National ID",
    fName: "David",
    lName: "Okonkwo",
    name: "David Okonkwo",
    gender: "Male",
    email: "david.o@wilne.clinic",
    mobile: "+44 7700 900333",
    address: { city: "Bristol", country: "United Kingdom" },
    status: "PROBATION",
  },
  {
    _id: "7",
    officialID: "P9912003",
    officialDocumentType: "Passport",
    fName: "Aisha",
    lName: "Khan",
    name: "Aisha Khan",
    gender: "Female",
    email: "aisha.khan@wilne.clinic",
    mobile: "+44 7700 900444",
    address: { city: "Glasgow", country: "United Kingdom" },
    status: "ACTIVE",
  },
  {
    _id: "8",
    officialID: "DL778120",
    officialDocumentType: "Driver's License",
    fName: "Liam",
    lName: "Murphy",
    name: "Liam Murphy",
    gender: "Male",
    email: "liam.murphy@wilne.clinic",
    mobile: "+44 7700 900555",
    address: { city: "Liverpool", country: "United Kingdom" },
    status: "TERMINATED",
  },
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

const FILTERS: Array<{ value: "ALL" | EmployeeStatus; label: string }> = [
  { value: "ALL", label: "All" },
  { value: "ACTIVE", label: "Active" },
  { value: "PROBATION", label: "Probation" },
  { value: "SUSPENDED", label: "Suspended" },
  { value: "TERMINATED", label: "Terminated" },
];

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

export default function EmployeesSamplePage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"ALL" | EmployeeStatus>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EMPLOYEES.filter((emp) => {
      const matchesFilter = filter === "ALL" || emp.status === filter;
      const matchesQuery =
        q === "" ||
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.officialID.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
      <PageTitle
        eyebrow="HR · Employees"
        title="Employees"
        description="Browse the full employee directory. Search by name, email, or document ID and filter by employment status."
        actions={
          <Button size="lg">
            <PlusIcon className="h-4 w-4" weight="bold" />
            New employee
          </Button>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search employees…"
            className="pl-9"
            aria-label="Search employees"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                filter === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <UsersIcon className="h-4 w-4" />
        <span>
          {filtered.length} {filtered.length === 1 ? "employee" : "employees"}
        </span>
      </div>

      {/* Table (desktop) */}
      <div className="hidden overflow-hidden rounded-lg border border-border bg-card md:block">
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
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {initials(emp.name)}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">{emp.name}</span>
                      <span className="text-xs text-muted-foreground">{emp.email}</span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-foreground">{emp.officialDocumentType}</span>
                    <span className="text-xs text-muted-foreground">{emp.officialID}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{emp.gender}</td>
                <td className="px-4 py-3 text-muted-foreground">{emp.mobile ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {emp.address ? `${emp.address.city}, ${emp.address.country}` : "—"}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={emp.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No employees match your search.
          </p>
        )}
      </div>

      {/* Cards (mobile) */}
      <div className="flex flex-col gap-3 md:hidden">
        {filtered.map((emp) => (
          <div
            key={emp._id}
            className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {initials(emp.name)}
                </span>
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">{emp.name}</span>
                  <span className="text-xs text-muted-foreground">{emp.gender}</span>
                </div>
              </div>
              <StatusBadge status={emp.status} />
            </div>
            <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <EnvelopeSimpleIcon className="h-4 w-4 shrink-0" />
                {emp.email}
              </span>
              <span className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 shrink-0" />
                {emp.mobile ?? "—"}
              </span>
              <span className="flex items-center gap-2">
                <IdentificationCardIcon className="h-4 w-4 shrink-0" />
                {emp.officialDocumentType} · {emp.officialID}
              </span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="rounded-lg border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
            No employees match your search.
          </p>
        )}
      </div>
    </div>
  );
}
