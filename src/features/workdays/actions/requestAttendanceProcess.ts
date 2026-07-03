"use server";

import { ActionResult } from "@/features/ActionResult";
import { resolveUser } from "@/lib/identities/resolveUser";
import { requestProcess } from "@/services/Workdays/core/AttendanceProcesses/requestProcess";

export type RequestAttendanceProcessData = {
  processID: string;
  expiresAt: number;
};

export const requestAttendanceProcessAction =
  async (): Promise<ActionResult<RequestAttendanceProcessData>> => {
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

      const process = await requestProcess({
        employeeID: user.employeeID,
        name: user.name,
      });

      return {
        success: true,
        data: {
          processID: process._id,
          expiresAt: process.expiresAt.getTime(),
        },
      };
    } catch (error) {
      console.error("[v0] requestAttendanceProcess failed:", error);
      return {
        success: false,
        error: {
          code: "UNKNOWN",
          message: "Could not start attendance. Please try again.",
        },
      };
    }
  };
