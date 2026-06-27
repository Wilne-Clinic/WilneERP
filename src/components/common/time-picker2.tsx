"use client";

import { ClockIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type TimePickerProps = {
  value?: string;
  onChange?: (value: string) => void;
  mode?: "12HR" | "24HR"
  showIcon?: boolean;
  disabled?: boolean;
  className?: string;
};

export const TimePicker2 = ({
  value = "00:00",
  onChange,
  mode = "12HR",
  showIcon = true,
  disabled,
  className,
}: TimePickerProps) => {
  const handleClick = () => { };
  const displayText = "04:00";

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            size="sm"
            variant="outline"
            className={cn("flex items-center shrink-0 min-h-7 px-2 gap-1.5", className)}
            onClick={handleClick}
          >
            <span className="tabular-nums">{displayText}</span>
            {showIcon && (
              <ClockIcon className="size-3.5 shrink-0 text-muted-foreground" />
            )}
          </Button>
        }
      />
      <PopoverContent
        align="start"
        className="w-auto flex-row gap-0 p-1.5"
      >
        
      </PopoverContent>
    </Popover>
  );
};
