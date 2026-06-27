"use client";

import { useState } from "react";
import { CopyIcon } from "lucide-react";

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
import { TimePicker, type HourCycle } from "@/components/common/time-picker";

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
  late: string;
  end: string;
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
  late: "10:00",
  end: "18:00",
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

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs text-muted-foreground">{children}</span>
);

export default function WorkdaysSamplePage() {
  const [timezone, setTimezone] = useState("Asia/Bangkok");
  const [hourCycle, setHourCycle] = useState<HourCycle>(24);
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
        {/* Timezone + clock format */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">Timezone</span>
            <span className="text-xs text-muted-foreground">
              Used to evaluate arrival and working hours.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Select
              value={String(hourCycle)}
              onValueChange={(v) => v && setHourCycle(Number(v) as HourCycle)}
            >
              <SelectTrigger className="w-28" aria-label="Clock format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24">24-hour</SelectItem>
                <SelectItem value="12">12-hour</SelectItem>
              </SelectContent>
            </Select>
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

        {/* Day rows — two lines: toggle/name on top, controls below */}
        <div className="flex flex-col">
          {DAYS.map((day) => {
            const draft = days[day];
            return (
              <div
                key={day}
                className="flex flex-col gap-3 border-b border-border py-4 last:border-b-0"
              >
                {/* Line 1: toggle + day name */}
                <div className="flex items-center gap-3">
                  <Switch
                    checked={draft.enabled}
                    onCheckedChange={(checked) =>
                      updateDay(day, { enabled: checked })
                    }
                    aria-label={`Toggle ${day}`}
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

                {/* Line 2: type select + type-specific controls */}
                {draft.enabled && (
                  <div className="flex flex-wrap items-center gap-3 pl-12">
                    <Select
                      value={draft.type}
                      onValueChange={(v) =>
                        v && updateDay(day, { type: v as HoursType })
                      }
                    >
                      <SelectTrigger className="min-w-36" aria-label={`${day} hours type`}>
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
                      <div className="flex flex-wrap items-center gap-2">
                        <FieldLabel>Start</FieldLabel>
                        <TimePicker
                          value={draft.start}
                          onChange={(v) => updateDay(day, { start: v })}
                          hourCycle={hourCycle}
                          aria-label={`${day} start time`}
                        />
                        <FieldLabel>Latest</FieldLabel>
                        <TimePicker
                          value={draft.late}
                          onChange={(v) => updateDay(day, { late: v })}
                          hourCycle={hourCycle}
                          aria-label={`${day} latest arrival`}
                        />
                        <FieldLabel>End</FieldLabel>
                        <TimePicker
                          value={draft.end}
                          onChange={(v) => updateDay(day, { end: v })}
                          hourCycle={hourCycle}
                          aria-label={`${day} end time`}
                        />
                      </div>
                    )}

                    {draft.type === "Flexible" && (
                      <div className="flex flex-wrap items-center gap-2">
                        <FieldLabel>Start by</FieldLabel>
                        <TimePicker
                          value={draft.start}
                          onChange={(v) => updateDay(day, { start: v })}
                          hourCycle={hourCycle}
                          aria-label={`${day} earliest start`}
                        />
                        <FieldLabel>Latest</FieldLabel>
                        <TimePicker
                          value={draft.late}
                          onChange={(v) => updateDay(day, { late: v })}
                          hourCycle={hourCycle}
                          aria-label={`${day} latest arrival`}
                        />
                        <FieldLabel>Hours/day</FieldLabel>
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
                )}
              </div>
            );
          })}
        </div>
      </FormSection>
    </main>
  );
}
