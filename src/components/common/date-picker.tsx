// src/components/common/date-picker.tsx

"use client";

import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export const DatePicker = ({
  date,
  placeholder,
  onChange,
  invalid,
  className,
}: {
  date: Date | undefined;
  placeholder: string;
  onChange: (date: Date | undefined) => void;
  invalid?: boolean;
  className?: string;
}) => (
  <Popover>
    <PopoverTrigger
      render={
        <Button
          variant="outline"
          aria-invalid={invalid}
          className={cn("justify-start font-normal", className)}>
          {date ? format(date, "yyyy-MM-dd") : placeholder}
        </Button>
      }
    />
    <PopoverContent className="w-auto overflow-hidden p-0" align="start">
      <Calendar
        mode="single"
        selected={date}
        defaultMonth={date}
        captionLayout="dropdown"
        onSelect={onChange}
      />
    </PopoverContent>
  </Popover>
);
