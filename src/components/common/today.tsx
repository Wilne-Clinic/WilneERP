// src/components/common/today.tsx

import { cn } from "@/lib/utils";

const DEFAULT_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
};

export interface ITodayProps extends React.ComponentProps<"time"> {
  value: Date | null;
  dateFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const Today = ({
  value,
  dateFormat = DEFAULT_DATE_FORMAT,
  locale = "en-US",
  className,
  ...props
}: ITodayProps) => {
  const resolvedFormat = { ...DEFAULT_DATE_FORMAT, ...dateFormat };

  return (
    <time
      suppressHydrationWarning
      className={cn("tabular-nums select-none", className)}
      {...props}
    >
      {value ? value.toLocaleDateString(locale, resolvedFormat) : "--/--/--"}
    </time>
  );
};
