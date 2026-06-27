"use client";

import { useState } from "react";
import { ClockIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { FormSection } from "@/components/common/form-section";

type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

type HoursType = "Fixed" | "Flexible" | "Asynchronous";

// One flat draft per day; rendered fields depend on `type`. This is UI-only
// mock state — the real save would narrow this into the WorkHours union.
type DayDraft = {
  enabled: boolean;
  type: HoursType;
  start: string;
  end: string;
  late: string;
  hours: number;
};

const DAYS: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const TIMEZONES = [
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Europe/London",
  "America/New_York",
];

const HOURS_TYPES: { value: HoursType; label: string }[] = [
  { value: "Fixed", label: "Fixed" },
  { value: "Flexible", label: "Flexible" },
  { value: "Asynchronous", label: "Asynchronous" },
];

const defaultDay = (enabled: boolean): DayDraft => ({
  enabled,
  type: "Fixed",
  start: "09:00",
  end: "18:00",
  late: "10:00",
  hours: 8,
});

const initialDays = (): Record<DayOfWeek, DayDraft> =>
  DAYS.reduce(
    (acc, day) => {
      const isWeekday = day !== "Saturday" && day !== "Sunday";
      acc[day] = defaultDay(isWeekday);
      return acc;
    },
    {} as Record<DayOfWeek, DayDraft>,
  );

export default function WorkdaysSamplePage() {
  const [timezone, setTimezone] = useState("Asia/Bangkok");
  const [days, setDays] = useState<Record<DayOfWeek, DayDraft>>(initialDays);

  const updateDay = (day: DayOfWeek, patch: Partial<DayDraft>) => {
    setDays((prev) => ({ ...prev, [day]: { ...prev[day], ...patch } }));
  };

  const applyToWeekdays = () => {
    const source = days.Monday;
    setDays((prev) => {
      const next = { ...prev };
      (["Tuesday", "Wednesday", "Thursday", "Friday"] as DayOfWeek[]).forEach(
        (day) => {
          next[day] = { ...source };
        },
      );
      return next;
    });
  };

  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <FormSection title="Workdays">
        {/* Timezone */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">Timezone</span>
            <span className="text-xs text-muted-foreground">
              Used to evaluate arrival and working hours.
            </span>
          </div>
          <Select value={timezone} onValueChange={(v) => v && setTimezone(v)}>
            <SelectTrigger className="min-w-48">
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent>
              {TIMEZONES.map((tz) => (
                <SelectItem key={tz} value={tz}>
                  {tz}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Weekly schedule header */}
        <div className="flex items-center justify-between border-b border-border pb-2 pt-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Weekly schedule
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={applyToWeekdays}
          >
            <CopyIcon data-icon="inline-start" />
            Apply Monday to weekdays
          </Button>
        </div>

        {/* Day rows */}
        <div className="flex flex-col gap-1">
          {DAYS.map((day) => {
            const draft = days[day];
            return (
              <div
                key={day}
                className="flex flex-col gap-3 rounded-md px-1 py-3 sm:flex-row sm:items-center sm:gap-4"
              >
                {/* Toggle + day name */}
                <div className="flex w-32 shrink-0 items-center gap-3">
                  <Switch
                    checked={draft.enabled}
                    onCheckedChange={(checked) =>
                      updateDay(day, { enabled: checked })
                    }
                  />
                  <span
                    className={
                      draft.enabled
                        ? "text-sm font-medium text-foreground"
                        : "text-sm text-muted-foreground"
                    }
                  >
                    {day}
                  </span>
                </div>

                {/* Conditional controls */}
                {draft.enabled ? (
                  <div className="flex flex-1 flex-wrap items-center gap-3">
                    <Select
                      value={draft.type}
                      onValueChange={(v) =>
                        v && updateDay(day, { type: v as HoursType })
                      }
                    >
                      <SelectTrigger className="min-w-32">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {HOURS_TYPES.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {draft.type === "Fixed" && (
                      <div className="flex items-center gap-2">
                        <ClockIcon className="size-3.5 text-muted-foreground" />
                        <Input
                          type="time"
                          value={draft.start}
                          onChange={(e) =>
                            updateDay(day, { start: e.target.value })
                          }
                          className="w-28"
                          aria-label={`${day} start time`}
                        />
                        <span className="text-xs text-muted-foreground">to</span>
                        <Input
                          type="time"
                          value={draft.end}
                          onChange={(e) =>
                            updateDay(day, { end: e.target.value })
                          }
                          className="w-28"
                          aria-label={`${day} end time`}
                        />
                      </div>
                    )}

                    {draft.type === "Flexible" && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          Start by
                        </span>
                        <Input
                          type="time"
                          value={draft.start}
                          onChange={(e) =>
                            updateDay(day, { start: e.target.value })
                          }
                          className="w-28"
                          aria-label={`${day} earliest start`}
                        />
                        <span className="text-xs text-muted-foreground">
                          Latest
                        </span>
                        <Input
                          type="time"
                          value={draft.late}
                          onChange={(e) =>
                            updateDay(day, { late: e.target.value })
                          }
                          className="w-28"
                          aria-label={`${day} latest arrival`}
                        />
                        <span className="text-xs text-muted-foreground">
                          Hours/day
                        </span>
                        <Input
                          type="number"
                          min={0}
                          max={24}
                          value={draft.hours}
                          onChange={(e) =>
                            updateDay(day, { hours: Number(e.target.value) })
                          }
                          className="w-16"
                          aria-label={`${day} required hours`}
                        />
                      </div>
                    )}

                    {draft.type === "Asynchronous" && (
                      <span className="text-xs text-muted-foreground">
                        No fixed hours — counts as a working day.
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="flex-1 text-xs text-muted-foreground">
                    Day off
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </FormSection>
    </main>
  );
}
