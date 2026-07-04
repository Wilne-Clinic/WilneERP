// src/components/common/workdays-card.tsx

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Time } from "@/components/common/time";
import { cn } from "@/lib/utils";

const DEFAULT_DATETIME_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
};

export interface IWorkdaysCardProps extends Omit<React.ComponentProps<"div">, "children"> {
  title: string;
  onTitleClick?: () => void;
  locale?: string;
  datetimeFormat?: Intl.DateTimeFormatOptions;
  children?: React.ReactNode | ((now: Date | null) => React.ReactNode);
}

export const WorkdaysCard = ({
  title,
  className,
  children,
  onTitleClick,
  locale = "en-US",
  datetimeFormat,
  ...others
}: IWorkdaysCardProps) => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const resolvedFormat = { ...DEFAULT_DATETIME_FORMAT, ...datetimeFormat };
  const today = (now ?? new Date()).toLocaleDateString(locale, resolvedFormat);

  return (
    <div>
      <Card className={cn("w-full max-w-sm", className)} {...others}>
        <CardHeader>
          <Link
            href="/workdays"
            className="text-xs font-medium tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm w-fit"
          >
            Workdays
          </Link>
          <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
            {onTitleClick ? (
              <button
                type="button"
                onClick={onTitleClick}
                className="text-left transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-pointer select-none"
              >
                {title}
              </button>
            ) : (
              <span className="select-none">{title}</span>
            )}
          </CardTitle>
          <CardDescription className="flex items-center justify-between">
            <span className="select-none">{today}</span>
            <Time
              locale={locale}
              timeFormat={resolvedFormat}
              value={now}
            />
          </CardDescription>
        </CardHeader>
        <CardContent>
          {typeof children === "function" ? children(now) : children}
        </CardContent>
      </Card>
    </div>
  );
};
