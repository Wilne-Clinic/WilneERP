"use client";

import { useState } from "react";
import { Workdays } from "@/features/hr/components/Workdays";
import { DEFAULT_TIMEZONE } from "@/components/common/timezone-select";
import type {
  DayOfWeek,
  WorkingHours,
} from "@/services/HR/projections/EmployeeProfiles/schema";

// Mimics the EmployeeDetail "Work" tab layout to preview the Workdays
// component in its real two-column context (responsive desktop / mobile).
export default function WorkdaysPlacementSamplePage() {
  // Starts empty (all rest days), matching a brand-new employee profile.
  const [officeHours, setOfficeHours] = useState<
    Partial<Record<DayOfWeek, WorkingHours>> | null
  >(null);
  const [timezone, setTimezone] = useState(DEFAULT_TIMEZONE);

  return (
    <main className="p-6">
      <div className="mx-auto max-w-5xl rounded-xl border border-border bg-card p-6">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
          {/* Left column: mock Work Information + Workdays */}
          <div className="flex flex-col gap-8">
            <section className="space-y-4">
              <h2 className="border-b border-border pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Work Information
              </h2>
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <p>Position — Software Engineer</p>
                <p>Status — Active</p>
                <p>Department — Engineering</p>
                <p>Manager — None</p>
              </div>
            </section>

            <Workdays
              officeHours={officeHours}
              timezone={timezone}
              onChange={(next) => {
                setOfficeHours(next.officeHours);
                setTimezone(next.timezone);
              }}
            />
          </div>

          {/* Right column placeholder for the org chart */}
          <section className="space-y-4">
            <h2 className="border-b border-border pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Organization Chart
            </h2>
            <div className="rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
              Org chart preview
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
