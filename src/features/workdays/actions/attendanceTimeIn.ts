// src/features/workdays/actions/attendanceTimeIn.ts
"use server";

import { revalidatePath } from "next/cache";
import { ActionResult } from "@/features/ActionResult";
import { resolveUser } from "@/lib/identities/resolveUser";
import { toLocalDate } from "@/lib/dt";
import { DayOfWeek } from "@/services/HR/projections/EmployeeProfiles/schema";
import { service } from "@/services/service";
import { attendanceTimeIn } from "@/services/Workdays/commands/AttendanceTimeIn";
import { getByID as getWorkdayByID } from "@/services/Workdays/projections/EmployeeWorkdays/qr/getByID";
import { isTimeLate } from "@/services/Workdays/utils/isTimeLate";

const DAYS: DayOfWeek[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const localWeekday = (at: Date, timezone: number): DayOfWeek =>
  DAYS[toLocalDate(at, timezone).getUTCDay()];

export const attendanceTimeInAction = async (): Promise<ActionResult> => {
  try {
    const user = await resolveUser();
    if (!user) {
      return {
        success: false,
        error: {
          code: "UNAUTHENTICATED",
          message: "Your session has expired. Please sign in again.",
        },
      };
    }

    const workday = await getWorkdayByID({ _id: user.employeeID });

    if (workday?.status === "OnDuty") {
      return {
        success: false,
        error: {
          code: "ALREADY_ON_DUTY",
          message: "You're already clocked in.",
        },
      };
    }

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
        timezone: user.timezone,
        isLate,
      },
      _version: _version + 1,
    });

    await service.dispatch(command);

    revalidatePath("/workdays/attendances/me");

    return { success: true };
  } catch (error) {
    console.error("[attendanceTimeInAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not record your clock-in. Please try again.",
      },
    };
  }
};
