"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export function DatePicker({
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
}) {

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            aria-invalid={invalid}
            className={cn("justify-start font-normal", className)}>
            {date ? date.toISOString().split("T")[0] : placeholder}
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
  )
}
