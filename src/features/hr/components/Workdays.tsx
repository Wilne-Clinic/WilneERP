"use client";

import { useState } from "react";
import { CoffeeIcon, PencilIcon, ZapIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { TimePicker } from "@/components/common/time-picker";
import { DEFAULT_TIMEZONE, TimezoneSelect } from "@/components/common/timezone-select";
import { cn } from "@/lib/utils";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { toCommon } from "@/lib/i18n/toCommon";
import type {
  DayOfWeek,
  WorkingHours,
} from "@/services/HR/projections/EmployeeProfiles/schema";

type OfficeHours = Partial<Record<DayOfWeek, WorkingHours>> | null;

type HoursType = WorkingHours["type"]; // "Fixed" | "Flexible" | "ROWE"

// Editing-friendly representation that keeps every field around even when the
// current type doesn't use it, so toggling between types is lossless.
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

const TYPE_OPTIONS: { value: HoursType; label: string }[] = [
  { value: "Fixed", label: "Fixed" },
  { value: "Flexible", label: "Flexible" },
  { value: "ROWE", label: "ROWE" },
];

// Defaults applied when a rest day is switched on for the first time.
const DEFAULT_WORKING_DRAFT: Omit<DayDraft, "enabled"> = {
  type: "Fixed",
  start: "09:00",
  late: "09:30",
  end: "18:00",
  hours: 8,
};

const pad = (n: number) => String(n).padStart(2, "0");

// "08:30" -> "8:30" (drop the leading zero on the hour, like the summary view).
const formatTime = (t: string) => {
  const [h, m] = t.split(":");
  return `${Number.parseInt(h, 10)}:${m}`;
};

// 9.5 -> "9:30" for the flexible required-hours badge.
const formatHours = (n: number) => {
  const h = Math.floor(n);
  const m = Math.round((n - h) * 60);
  return `${h}:${pad(m)}`;
};

const summarize = (d: DayDraft, restDayLabel: string): string => {
  if (!d.enabled) return `- ${restDayLabel} -`;
  if (d.type === "ROWE") return "ROWE";
  if (d.type === "Fixed") {
    return `Fixed – ${formatTime(d.start)} (${formatTime(d.late)}) – ${formatTime(d.end)}`;
  }
  return `Flex – ${formatTime(d.start)} (${formatTime(d.late)}) [${formatHours(d.hours)} H]`;
};

// Short status shown in the day rail.
const railStatus = (d: DayDraft, restDayLabel: string): string => {
  if (!d.enabled) return restDayLabel;
  if (d.type === "ROWE") return "ROWE";
  if (d.type === "Fixed") return `${formatTime(d.start)}–${formatTime(d.end)}`;
  return `Flex · ${formatHours(d.hours)}h`;
};

// officeHours (schema) -> per-day editing drafts. Absent day = rest day.
const fromOfficeHours = (officeHours: OfficeHours): Record<DayOfWeek, DayDraft> => {
  const result = {} as Record<DayOfWeek, DayDraft>;
  for (const day of DAYS) {
    const wh = officeHours?.[day];
    if (!wh) {
      result[day] = { enabled: false, ...DEFAULT_WORKING_DRAFT };
      continue;
    }
    if (wh.type === "Fixed") {
      result[day] = {
        enabled: true,
        type: "Fixed",
        start: wh.start,
        late: wh.late,
        end: wh.end,
        hours: DEFAULT_WORKING_DRAFT.hours,
      };
    } else if (wh.type === "Flexible") {
      result[day] = {
        enabled: true,
        type: "Flexible",
        start: wh.start,
        late: wh.late,
        end: DEFAULT_WORKING_DRAFT.end,
        hours: wh.hours,
      };
    } else {
      result[day] = { enabled: true, ...DEFAULT_WORKING_DRAFT, type: "ROWE" };
    }
  }
  return result;
};

// per-day editing drafts -> officeHours (schema). Rest days are omitted.
const toOfficeHours = (
  drafts: Record<DayOfWeek, DayDraft>,
): Partial<Record<DayOfWeek, WorkingHours>> => {
  const result: Partial<Record<DayOfWeek, WorkingHours>> = {};
  for (const day of DAYS) {
    const d = drafts[day];
    if (!d.enabled) continue;
    if (d.type === "Fixed") {
      result[day] = { type: "Fixed", start: d.start, late: d.late, end: d.end };
    } else if (d.type === "Flexible") {
      result[day] = { type: "Flexible", start: d.start, late: d.late, hours: d.hours };
    } else {
      result[day] = { type: "ROWE" };
    }
  }
  return result;
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[0.65rem] font-medium uppercase tracking-wide text-muted-foreground">
      {children}
    </span>
  );
}

interface IWorkdaysProps {
  officeHours: OfficeHours;
  timezone: number;
  onChange: (next: {
    officeHours: Partial<Record<DayOfWeek, WorkingHours>>;
    timezone: number;
  }) => void;
  className?: string;
}

export const Workdays = ({
  officeHours,
  timezone,
  onChange,
  className,
}: IWorkdaysProps) => {
  const t = toTranslations("hr").zone("employeeDetails");
  const c = toCommon();
  const f = (key: string, values?: Record<string, string | number | Date>) =>
    t(`tabs.work.fields.${key}`, values);
  const dayAbbr: Record<DayOfWeek, string> = {
    Monday: f("monday"),
    Tuesday: f("tuesday"),
    Wednesday: f("wednesday"),
    Thursday: f("thursday"),
    Friday: f("friday"),
    Saturday: f("saturday"),
    Sunday: f("sunday"),
  };
  const restDayLabel = f("restday");

  const committed = fromOfficeHours(officeHours);
  const [draft, setDraft] = useState<Record<DayOfWeek, DayDraft>>(committed);
  const [draftTimezone, setDraftTimezone] = useState<number>(timezone ?? DEFAULT_TIMEZONE);
  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>("Monday");

  const handleOpenChange = (next: boolean) => {
    // Seed the draft from committed props each time the dialog opens.
    if (next) {
      setDraft(fromOfficeHours(officeHours));
      setDraftTimezone(timezone ?? DEFAULT_TIMEZONE);
      setSelectedDay("Monday");
    }
    setOpen(next);
  };

  const updateDraft = (day: DayOfWeek, patch: Partial<DayDraft>) => {
    setDraft((prev) => ({ ...prev, [day]: { ...prev[day], ...patch } }));
  };

  // Copy the selected day's setup to every other enabled day (rest days untouched).
  const applyToEnabledDays = () => {
    const source = draft[selectedDay];
    setDraft((prev) => {
      const next = { ...prev };
      for (const day of DAYS) {
        if (prev[day].enabled) {
          next[day] = { ...source, enabled: true };
        }
      }
      return next;
    });
  };

  const handleSave = () => {
    onChange({ officeHours: toOfficeHours(draft), timezone: draftTimezone });
    setOpen(false);
  };

  const current = draft[selectedDay];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <section className={cn("space-y-4", className)}>
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {f("workdays")}
          </h2>
          <DialogTrigger
            render={
              <button
                type="button"
                aria-label="Edit workdays"
                className="flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded"
              />
            }
          >
            <PencilIcon className="size-3.5" />
            Edit
          </DialogTrigger>
        </div>

        <DialogTrigger
          render={
            <button
              type="button"
              aria-label="Edit workdays"
              className="group block w-full rounded-md text-left transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
          }
        >
          <dl className="flex flex-col gap-1.5 p-1">
            {DAYS.map((day) => {
              const d = committed[day];
              return (
                <div key={day} className="flex items-baseline gap-3 text-sm">
                  <dt className="w-10 shrink-0 font-medium text-muted-foreground">
                    {dayAbbr[day]}
                  </dt>
                  <dd
                    className={cn(
                      "tabular-nums",
                      d.enabled ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {summarize(d, restDayLabel)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </DialogTrigger>
      </section>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{f("edit-workdays")}</DialogTitle>
          <DialogDescription>
            {f("edit-workdays-description")}
          </DialogDescription>
        </DialogHeader>

        {/* Timezone */}
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <FieldLabel>{f("edit-workdays-timezone")}</FieldLabel>
            <span className="text-xs text-muted-foreground">
              {f("edit-workdays-timezone-description")}
            </span>
          </div>
          <TimezoneSelect
            value={draftTimezone}
            onChange={setDraftTimezone}
            className="sm:w-56"
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
          {/* Day rail */}
          <div className="flex shrink-0 flex-col gap-0.5 sm:w-48">
            {DAYS.map((day) => {
              const d = draft[day];
              const active = day === selectedDay;
              return (
                <div
                  key={day}
                  className={cn(
                    "flex items-center gap-1 rounded-md pr-2 transition-colors",
                    active ? "bg-accent" : "hover:bg-accent/50",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className="flex flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                  >
                    <span
                      className={cn(
                        "w-9 shrink-0 text-xs font-semibold",
                        active ? "text-accent-foreground" : "text-foreground",
                      )}
                    >
                      {dayAbbr[day]}
                    </span>
                    <span
                      className={cn(
                        "truncate text-[0.7rem] tabular-nums",
                        d.enabled
                          ? "text-muted-foreground"
                          : "text-muted-foreground/60",
                      )}
                    >
                      {railStatus(d, restDayLabel)}
                    </span>
                  </button>
                  <Switch
                    checked={d.enabled}
                    onCheckedChange={(checked) =>
                      updateDraft(day, { enabled: checked })
                    }
                    aria-label={`${day} working day`}
                  />
                </div>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="min-h-56 flex-1 rounded-lg border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-sm font-medium text-foreground">
                {selectedDay}
              </h3>
              {current.enabled && (
                <button
                  type="button"
                  onClick={applyToEnabledDays}
                  className="text-sm font-medium text-primary transition-colors hover:text-primary/80 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded"
                >
                  Apply all
                </button>
              )}
            </div>

            {!current.enabled ? (
              <div className="mt-4 flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border py-10 text-center">
                <CoffeeIcon className="size-6 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">
                  {f("edit-workdays-empty-message", { day: selectedDay })}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateDraft(selectedDay, { enabled: true })}
                >
                  {f("edit-workdays-empty-button")}
                </Button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-4">
                {/* Segmented type control */}
                <div className="flex flex-col gap-1.5">
                  <FieldLabel>Tracking</FieldLabel>
                  <div className="inline-flex rounded-md border border-border bg-muted/50 p-0.5">
                    {TYPE_OPTIONS.map((t) => {
                      const selected = current.type === t.value;
                      return (
                        <button
                          key={t.value}
                          type="button"
                          onClick={() =>
                            updateDraft(selectedDay, { type: t.value })
                          }
                          className={cn(
                            "rounded px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                            selected
                              ? "bg-background text-foreground shadow-xs"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {current.type === "Fixed" && (
                  <div className="flex flex-wrap gap-4">
                    <div className="flex flex-col gap-1.5">
                      <FieldLabel>Start</FieldLabel>
                      <TimePicker
                        value={current.start}
                        onChange={(v) => updateDraft(selectedDay, { start: v })}
                        aria-label={`${selectedDay} start time`}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <FieldLabel>Latest arrival</FieldLabel>
                      <TimePicker
                        value={current.late}
                        onChange={(v) => updateDraft(selectedDay, { late: v })}
                        aria-label={`${selectedDay} latest arrival`}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <FieldLabel>End</FieldLabel>
                      <TimePicker
                        value={current.end}
                        onChange={(v) => updateDraft(selectedDay, { end: v })}
                        aria-label={`${selectedDay} end time`}
                      />
                    </div>
                  </div>
                )}

                {current.type === "Flexible" && (
                  <div className="flex flex-wrap gap-4">
                    <div className="flex flex-col gap-1.5">
                      <FieldLabel>Earliest start</FieldLabel>
                      <TimePicker
                        value={current.start}
                        onChange={(v) => updateDraft(selectedDay, { start: v })}
                        aria-label={`${selectedDay} earliest start`}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <FieldLabel>Latest arrival</FieldLabel>
                      <TimePicker
                        value={current.late}
                        onChange={(v) => updateDraft(selectedDay, { late: v })}
                        aria-label={`${selectedDay} latest arrival`}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <FieldLabel>Required hours</FieldLabel>
                      <div className="flex items-center gap-1.5">
                        <Input
                          type="number"
                          min={0}
                          max={24}
                          step={0.5}
                          value={current.hours}
                          onChange={(e) =>
                            updateDraft(selectedDay, {
                              hours: Number(e.target.value),
                            })
                          }
                          className="w-20"
                          aria-label={`${selectedDay} required hours`}
                        />
                        <span className="text-xs text-muted-foreground">
                          h / day
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {current.type === "ROWE" && (
                  <div className="flex items-start gap-3 rounded-md border border-border bg-muted/40 p-3">
                    <ZapIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">
                      Results-Only Work Environment — counts as a working day with no fixed start or end time.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>{c.actions.cancel()}</DialogClose>
          <Button onClick={handleSave}>{c.actions.saveChanges()}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
