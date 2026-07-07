// src/app/workdays/attendances/station/page.tsx

import { PageContent } from "@/components/core/page-content";
import { AttendanceStation } from "@/features/workdays/components/AttendanceStation";

const AttendancesStationPage = () => {
  return (
    <PageContent className="flex flex-col items-center py-8">
      <AttendanceStation />
    </PageContent>
  );
};

export default AttendancesStationPage;
