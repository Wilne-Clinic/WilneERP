// src/components/common/workdays-card.tsx

"use client";

import { useEffect, useState } from "react";
import { LayoutGridIcon } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Time } from "@/components/common/time";
import { Today } from "@/components/common/today";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface IWorkdaysCardProps extends Omit<React.ComponentProps<"div">, "children"> {
  title: string;
  titleLink?: string;
  locale?: string;
  dateFormat?: Intl.DateTimeFormatOptions;
  timeFormat?: Intl.DateTimeFormatOptions;
  children?: React.ReactNode | ((now: Date) => React.ReactNode);
}

export const WorkdaysCard = ({
  title,
  className,
  children,
  titleLink,
  locale = "en-US",
  dateFormat,
  timeFormat,
  ...others
}: IWorkdaysCardProps) => {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-sm">
      <Card className={cn("pt-3", className)} {...others}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Link
              href="/workdays"
              className="text-xs font-medium tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm w-fit"
            >
              Workdays
            </Link>
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/" />}
              nativeButton={false}
              aria-label="All Applications"
              className="hidden md:flex size-7 p-0 shrink-0"
            >
              <LayoutGridIcon className="size-5" />
            </Button>
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
            {titleLink ? (
              <Link
                href={titleLink}
                className="text-left transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm select-none"
              >
                {title}
              </Link>
            ) : (
              <span className="select-none">{title}</span>
            )}
          </CardTitle>
          <CardDescription className="flex items-center justify-between">
            <Today locale={locale} dateFormat={dateFormat} value={now} />
            <Time locale={locale} timeFormat={timeFormat} value={now} />
          </CardDescription>
        </CardHeader>
        <CardContent>
          {typeof children === "function" ? children(now) : children}
        </CardContent>
      </Card>
    </div>
  );
};
