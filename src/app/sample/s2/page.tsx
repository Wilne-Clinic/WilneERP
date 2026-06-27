"use client";

import { useState } from "react";
import { PencilIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { TimePicker } from "@/components/common/time-picker";
import { cn } from "@/lib/utils";

type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

type HoursType = "Fixed" | "Flexible" | "Asynchronous";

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

const DAY_ABBR: Record<DayOfWeek, string> = {
  Monday: "MON",
  Tuesday: "TUE",
  Wednesday: "WED",
  Thursday: "THU",
  Friday: "FRI",
  Saturday: "SAT",
  Sunday: "SUN",
};

const HOURS_TYPES: { value: HoursType; label: string }[] = [
  { value: "Fixed", label: "Fixed" },
  { value: "Flexible", label: "Flexible" },
  { value: "Asynchronous", label: "Asynchronous (ROWE)" },
];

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

const summarize = (d: DayDraft): string => {
  if (!d.enabled) return "Rest day";
  if (d.type === "Asynchronous") return "Rowe";
  if (d.type === "Fixed") {
    return `Fixed – ${formatTime(d.start)} (${formatTime(d.late)}) – ${formatTime(d.end)}`;
  }
  return `Flex – ${formatTime(d.start)} (${formatTime(d.late)}) [${formatHours(d.hours)} H]`;
};

const initialDays = (): Record<DayOfWeek, DayDraft> => ({
  Monday: { enabled: true, type: "Fixed", start: "08:30", late: "09:00", end: "17:00", hours: 8 },
  Tuesday: { enabled: true, type: "Fixed", start: "08:30", late: "09:00", end: "17:00", hours: 8 },
  Wednesday: { enabled: true, type: "Fixed", start: "08:30", late: "09:00", end: "17:00", hours: 8 },
  Thursday: { enabled: true, type: "Fixed", start: "08:30", late: "09:00", end: "17:00", hours: 8 },
  Friday: { enabled: true, type: "Flexible", start: "08:30", late: "10:00", end: "17:00", hours: 9.5 },
  Saturday: { enabled: true, type: "Asynchronous", start: "09:00", late: "10:00", end: "18:00", hours: 8 },
  Sunday: { enabled: false, type: "Fixed", start: "09:00", late: "10:00", end: "18:00", hours: 8 },
});

export default function WorkdaysSummarySamplePage() {
  const [days, setDays] = useState<Record<DayOfWeek, DayDraft>>(initialDays);
  const [draft, setDraft] = useState<Record<DayOfWeek, DayDraft>>(initialDays);
  const [open, setOpen] = useState(false);

  const handleOpenChange = (next: boolean) => {
    // Seed the draft from committed state each time the dialog opens.
    if (next) setDraft(days);
    setOpen(next);
  };

  const updateDraft = (day: DayOfWeek, patch: Partial<DayDraft>) => {
    setDraft((prev) => ({ ...prev, [day]: { ...prev[day], ...patch } }));
  };

  const handleSave = () => {
    setDays(draft);
    setOpen(false);
  };

  return (
    <main className="flex justify-center p-6">
      <div className="w-[520px] max-w-full">
        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger
            render={
              <button
                type="button"
                aria-label="Edit workdays"
                className="group w-full rounded-lg border border-border bg-card p-4 text-left transition-colors hover:border-foreground/30 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            }
          >
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h2 className="font-heading text-sm font-medium text-foreground">
                Workdays
              </h2>
              <PencilIcon className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <dl className="mt-3 flex flex-col gap-1.5">
              {DAYS.map((day) => {
                const d = days[day];
                return (
                  <div key={day} className="flex items-baseline gap-3 text-sm">
                    <dt className="w-10 shrink-0 font-medium text-muted-foreground">
                      {DAY_ABBR[day]}
                    </dt>
                    <dd
                      className={cn(
                        "tabular-nums",
                        d.enabled ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {summarize(d)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </DialogTrigger>

          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit Workdays</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-1">
              {DAYS.map((day) => {
                const d = draft[day];
                return (
                  <div
                    key={day}
                    className="flex flex-col gap-2 rounded-md px-1 py-2"
                  >
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={d.enabled}
                        onCheckedChange={(checked) =>
                          updateDraft(day, { enabled: checked })
                        }
                        aria-label={`${day} working day`}
                      />
                      <span
                        className={cn(
                          "w-10 text-sm font-medium",
                          d.enabled ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {DAY_ABBR[day]}
                      </span>

                      {d.enabled ? (
                        <Select
                          value={d.type}
                          onValueChange={(v) =>
                            v && updateDraft(day, { type: v as HoursType })
                          }
                        >
                          <SelectTrigger className="min-w-44">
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
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Rest day
                        </span>
                      )}
                    </div>

                    {d.enabled && d.type === "Fixed" && (
                      <div className="flex flex-wrap items-center gap-2 pl-[3.25rem]">
                        <TimePicker
                          value={d.start}
                          onChange={(v) => updateDraft(day, { start: v })}
                          aria-label={`${day} start time`}
                        />
                        <span className="text-xs text-muted-foreground">late</span>
                        <TimePicker
                          value={d.late}
                          onChange={(v) => updateDraft(day, { late: v })}
                          showIcon={false}
                          aria-label={`${day} latest arrival`}
                        />
                        <span className="text-xs text-muted-foreground">to</span>
                        <TimePicker
                          value={d.end}
                          onChange={(v) => updateDraft(day, { end: v })}
                          showIcon={false}
                          aria-label={`${day} end time`}
                        />
                      </div>
                    )}

                    {d.enabled && d.type === "Flexible" && (
                      <div className="flex flex-wrap items-center gap-2 pl-[3.25rem]">
                        <span className="text-xs text-muted-foreground">
                          Start by
                        </span>
                        <TimePicker
                          value={d.start}
                          onChange={(v) => updateDraft(day, { start: v })}
                          showIcon={false}
                          aria-label={`${day} earliest start`}
                        />
                        <span className="text-xs text-muted-foreground">
                          Latest
                        </span>
                        <TimePicker
                          value={d.late}
                          onChange={(v) => updateDraft(day, { late: v })}
                          showIcon={false}
                          aria-label={`${day} latest arrival`}
                        />
                        <span className="text-xs text-muted-foreground">Hours</span>
                        <Input
                          type="number"
                          min={0}
                          max={24}
                          step={0.5}
                          value={d.hours}
                          onChange={(e) =>
                            updateDraft(day, { hours: Number(e.target.value) })
                          }
                          className="w-20"
                          aria-label={`${day} required hours`}
                        />
                      </div>
                    )}

                    {d.enabled && d.type === "Asynchronous" && (
                      <span className="pl-[3.25rem] text-xs text-muted-foreground">
                        No fixed hours — counts as a working day (ROWE).
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button onClick={handleSave}>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}
