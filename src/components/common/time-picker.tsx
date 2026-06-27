"use client";

import { useEffect, useRef } from "react";
import { ClockIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type TimePickerProps = {
  value?: string;
  onChange?: (value: string) => void;
  mode?: "12HR" | "24HR";
  minuteStep?: number;
  showIcon?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const parseValue = (value: string): { hour: number; minute: number } => {
  const [h, m] = value.split(":");
  const hour = Number.parseInt(h, 10);
  const minute = Number.parseInt(m, 10);
  return {
    hour: Number.isNaN(hour) ? 0 : Math.min(23, Math.max(0, hour)),
    minute: Number.isNaN(minute) ? 0 : Math.min(59, Math.max(0, minute)),
  };
};

type ColumnProps = {
  label: string;
  options: { value: number | string; label: string }[];
  selected: number | string;
  onSelect: (value: number | string) => void;
};

const Column = ({ label, options, selected, onSelect }: ColumnProps) => {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const node = listRef.current?.querySelector<HTMLElement>(
        "[data-selected='true']",
      );
      node?.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(raf);
  }, [selected]);

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label={label}
      className="no-scrollbar flex max-h-56 w-14 flex-col gap-1 overflow-y-auto"
    >
      {options.map((opt) => {
        const isSelected = opt.value === selected;
        return (
          <Button
            key={opt.value}
            type="button"
            variant={isSelected ? "default" : "ghost"}
            size="sm"
            role="option"
            data-selected={isSelected}
            aria-selected={isSelected}
            className="justify-center font-medium tabular-nums"
            onClick={() => onSelect(opt.value)}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
};

export const TimePicker = ({
  value = "00:00",
  onChange,
  mode = "12HR",
  minuteStep = 1,
  showIcon = true,
  disabled,
  className,
  "aria-label": ariaLabel,
}: TimePickerProps) => {
  const { hour, minute } = parseValue(value);
  const is12 = mode === "12HR";

  const emit = (nextHour: number, nextMinute: number) => {
    onChange?.(`${pad(nextHour)}:${pad(nextMinute)}`);
  };

  const hourOptions = (
    is12
      ? Array.from({ length: 12 }, (_, i) => i + 1)
      : Array.from({ length: 24 }, (_, i) => i)
  ).map((h) => ({ value: h, label: pad(h) }));

  const minuteValues = new Set<number>();
  for (let m = 0; m < 60; m += Math.max(1, minuteStep)) minuteValues.add(m);
  minuteValues.add(minute);
  const minuteOptions = Array.from(minuteValues)
    .sort((a, b) => a - b)
    .map((m) => ({ value: m, label: pad(m) }));

  const period: "AM" | "PM" = hour < 12 ? "AM" : "PM";
  const displayHour = is12 ? hour % 12 || 12 : hour;

  const handleHour = (v: number | string) => {
    const h = Number(v);
    if (!is12) return emit(h, minute);
    const base = h % 12;
    emit(period === "PM" ? base + 12 : base, minute);
  };

  const handleMinute = (v: number | string) => {
    emit(hour, Number(v));
  };

  const handlePeriod = (v: number | string) => {
    const base = hour % 12;
    emit(v === "PM" ? base + 12 : base, minute);
  };

  const displayText = is12
    ? `${pad(displayHour)}:${pad(minute)} ${period}`
    : `${pad(hour)}:${pad(minute)}`;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            size="sm"
            variant="outline"
            disabled={disabled}
            aria-label={ariaLabel}
            className={cn(
              "flex items-center shrink-0 min-h-7 px-2 gap-1.5",
              className,
            )}
          >
            <span className="tabular-nums">{displayText}</span>
            {showIcon && (
              <ClockIcon className="size-3.5 shrink-0 text-muted-foreground" />
            )}
          </Button>
        }
      />
      <PopoverContent align="start" className="w-auto flex-row gap-0 p-1.5">
        <Column
          label="Hour"
          options={hourOptions}
          selected={is12 ? displayHour : hour}
          onSelect={handleHour}
        />
        <Column
          label="Minute"
          options={minuteOptions}
          selected={minute}
          onSelect={handleMinute}
        />
        {is12 && (
          <Column
            label="AM or PM"
            options={[
              { value: "AM", label: "AM" },
              { value: "PM", label: "PM" },
            ]}
            selected={period}
            onSelect={handlePeriod}
          />
        )}
      </PopoverContent>
    </Popover>
  );
};
