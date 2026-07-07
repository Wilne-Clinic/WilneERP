// src/components/common/time.tsx

import { cn } from "@/lib/utils";

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
};

export interface ITimeProps extends React.ComponentProps<"time"> {
  value: Date | null;
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const Time = ({
  value,
  timeFormat,
  locale = "en-US",
  className,
  ...props
}: ITimeProps) => {
  const resolvedFormat = { ...DEFAULT_TIME_FORMAT, ...timeFormat };

  return (
    <time
      suppressHydrationWarning
      className={cn("tabular-nums select-none", className)}
      {...props}
    >
      {value ? value.toLocaleTimeString(locale, resolvedFormat) : "--:--:--"}
    </time>
  );
};
