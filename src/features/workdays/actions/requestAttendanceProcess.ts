"use server";

import { resolveUserID } from "@/lib/identities/resolveUserID";
import { requestProcess } from "@/services/Workdays/core/AttendanceProcesses/requestProcess";

export type RequestAttendanceProcessResult =
  | {
      success: true;
      processID: string;
    }
  | {
      success: false;
    };

export const requestAttendanceProcessAction =
  async (): Promise<RequestAttendanceProcessResult> => {
    try {
      const employeeID = await resolveUserID({ strict: true });

      const processID = await requestProcess({ employeeID });

      return { success: true, processID };
    } catch (error) {
      console.error("[v0] requestAttendanceProcess failed:", error);
      return { success: false };
    }
  };
