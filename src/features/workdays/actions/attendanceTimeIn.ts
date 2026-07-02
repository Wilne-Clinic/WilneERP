"use server";

import { revalidatePath } from "next/cache";
import { resolveUser } from "@/lib/identities/resolveUser";
import { getByID as getEmployeeProfilesByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";
import { DayOfWeek } from "@/services/HR/projections/EmployeeProfiles/schema";
import { service } from "@/services/service";
import { attendanceTimeIn } from "@/services/Workdays/commands/AttendanceTimeIn";
import { isTimeLate } from "@/services/Workdays/utils/isTimeLate";

export type AttendanceTimeInResult = {
  success: true;
} | {
  success: false;
};

const DAYS: DayOfWeek[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/**
 * Resolve the local weekday for a fixed UTC offset (hours). Using UTC getters on
 * an offset-shifted timestamp avoids the server's own timezone leaking in, and
 * correctly rolls the day over near local midnight.
 */
const localWeekday = (at: Date, timezone: number): DayOfWeek => {
  const local = new Date(at.getTime() + (timezone * 3600 * 1000));
  return DAYS[local.getUTCDay()];
};

export const attendanceTimeInAction = async (): Promise<AttendanceTimeInResult> => {
  try {
    const user = await resolveUser();
    if (!user) return { success: false };

    const now = new Date();
    const today = localWeekday(now, user.timezone);
    const workingHours = user.officeHours[today];

    const isLate = workingHours
      ? isTimeLate({ timezone: user.timezone, workingHours, at: now })
      : false;

    const { _version } = await service.getVersion(user.employeeID);

    const command = attendanceTimeIn({
      aggregateID: user.employeeID,
      _createdBy: user.employeeID,
      payloads: {
        employeeName: user.name,
        departmentID: user.departmentID,
        timedInAt: now,
        isLate,
      },
      _version: _version + 1,
    });

    await service.dispatch(command);

    revalidatePath("/workdays/attendances/me");

    return { success: true };
  } catch (error) {
    console.error("[v0] attendanceTimeInAction failed:", error);
    return { success: false };
  }
};
