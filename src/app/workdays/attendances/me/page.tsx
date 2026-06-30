// src/app/workdays/attendances/me/page.tsx

"use server";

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

const AttendancesPage = async () => {
  const workday = await getMyWorkdayAction();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <PageContent>
      <main className="flex justify-center mt-8">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Workdays
            </p>
            <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
              Attendance
            </CardTitle>
            <CardDescription>{today}</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendancePanel initialWorkday={workday} />
          </CardContent>
        </Card>
      </main>
    </PageContent>
  );
};

export default AttendancesPage;
