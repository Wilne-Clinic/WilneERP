"use server";

import { resolveUser } from "@/lib/identities/resolveUser";
import { getByID as getEmployeeProfilesByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";
import { service } from "@/services/service";
import { attendanceTimeIn } from "@/services/Workdays/commands/AttendanceTimeIn";
import { isTimeLate } from "@/services/Workdays/utils/isTimeLate";

export type AttendanceTimeInResult = {
  success: true;
} | {
  success: false;
};

export const attendanceTimeInAction = async (): Promise<AttendanceTimeInResult> => {
  try {
    const user = await resolveUser();

    if (user) {
      const profile = await getEmployeeProfilesByID({ _id: user.employeeID });

      if (profile) {
        const isLate = isTimeLate({
          timezone: profile.timezone,
          workingHours: profile.officeHours["Monday"],
        });
        const { _version } = await service.getVersion(user.employeeID);

        const timeIn = attendanceTimeIn({
          aggregateID: user.employeeID,
          _createdBy: user.employeeID,
          payloads: {
            employeeName: user.name,
            department: user.department,
            timedInAt: new Date(),
            isLate,
          },
          _version: _version + 1,
        });

        return { success: true };
      }
    }

    return { success: false };
  } catch (error) {
    console.error("[v0] verifyAttendanceCode failed:", error);
    return { success: false };
  }
};
