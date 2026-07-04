// src/app/workdays/attendances/me/page.tsx

"use server";

import { PageContent } from "@/components/core/page-content";
import { AttendancePanel } from "@/features/workdays/components/AttendanceProcess";
import { getMyWorkdayAction } from "@/features/workdays/actions/getMyWorkday";
import { WorkdaysCard } from "@/components/common/workdays-card";

const AttendancesPage = async () => {
  const workday = await getMyWorkdayAction();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <PageContent className="flex flex-col items-center py-8">
      <WorkdaysCard
        title="Attendance"
      >
        <AttendancePanel initialWorkday={workday} />
      </WorkdaysCard>
    </PageContent>
  );
};

export default AttendancesPage;
