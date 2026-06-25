"use server";

import { resolveUser } from "@/lib/identities/resolveUser";
import { requestProcess } from "@/services/Workdays/core/AttendanceProcesses/requestProcess";

export type RequestAttendanceProcessResult =
  | {
      success: true;
      processID: string;
      expiresAt: number;
    }
  | {
      success: false;
    };

export const requestAttendanceProcessAction =
  async (): Promise<RequestAttendanceProcessResult> => {
    try {
      const user = await resolveUser();

      if (!user) {
        return { success: false };
      }

      const process = await requestProcess({
        employeeID: user.employeeID,
        name: user.name,
      });

      return {
        success: true,
        processID: process._id,
        expiresAt: process.expiresAt.getTime(),
      };
    } catch (error) {
      console.error("[v0] requestAttendanceProcess failed:", error);
      return { success: false };
    }
  };
