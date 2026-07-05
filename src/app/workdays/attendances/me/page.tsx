// src/app/workdays/attendances/me/page.tsx

"use server";

import { PageContent } from "@/components/core/page-content";
import { AttendancePanel } from "@/features/workdays/components/AttendancePanel";
import { getMyWorkdayAction } from "@/features/workdays/actions/getMyWorkday";

const AttendancesPage = async () => {
  const workday = await getMyWorkdayAction();

  return (
    <PageContent className="flex flex-col items-center py-8">
      <AttendancePanel workday={workday} />
    </PageContent>
  );
};

export default AttendancesPage;
