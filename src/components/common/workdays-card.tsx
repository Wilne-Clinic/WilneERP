// src/components/common/workdays-card.tsx

"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LiveClock } from "@/components/common/live-clock";
import { cn } from "@/lib/utils";

export interface IWorkdaysCardProps
  extends Omit<React.ComponentProps<"div">, "children"> {
  title: string;
  /**
   * Children receive the ticking current time (refreshed every second),
   * so process panels (attendance, packing, ...) can render live durations.
   * `now` is null during SSR/first paint, before the clock is seeded.
   */
  children?: React.ReactNode | ((now: Date | null) => React.ReactNode);
}

export const WorkdaysCard = (props: IWorkdaysCardProps) => {
  const {
    title,
    className,
    children,
    ...rest
  } = props;

  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Seed on mount (avoids SSR/client hydration mismatch), then tick every second.
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className={cn("w-full max-w-sm", className)} {...rest}>
      <CardHeader>
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Workdays
        </p>
        <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
          {title}
        </CardTitle>
        <CardDescription className="flex items-center justify-between">
          <span>{today}</span>
          <LiveClock now={now} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        {typeof children === "function" ? children(now) : children}
      </CardContent>
    </Card>
  );
};
