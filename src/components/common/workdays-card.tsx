// src/components/common/workdays-card.tsx

"use client";

import { PageContent } from "@/components/core/page-content";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AttendancePanel } from "@/features/workdays/components/AttendanceProcess";
import { getMyWorkdayAction } from "@/features/workdays/actions/getMyWorkday";
import { cn } from "@/lib/utils";

export interface IWorkdaysCardProps extends React.ComponentProps<"div"> {
  title: string;
  children?: React.ReactNode;
}

export const WorkdaysCard = async (props: IWorkdaysCardProps) => {
  const {
    title,
    className,
    children,
  } = props;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className={cn("w-full max-w-sm", className)}>
      <CardHeader>
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Workdays
        </p>
        <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
          {title}
        </CardTitle>
        <CardDescription className="flex items-center justify-between">
          <div >
          {today}
          </div>
          <div>
            // current time with "hh:mm:ss" format
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
};
