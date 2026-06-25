"use server";

import { resolveUserID } from "@/lib/identities/resolveUserID";

export type VerifyAttendanceCodeParams = {
  processID: string;
  code: string;
};

export type VerifyAttendanceCodeResult =
  | {
      success: true;
    }
  | {
      success: false;
      reason?: "invalid" | "expired";
    };

/**
 * Thin UI action stub.
 *
 * TODO(domain): wire this to the `verifyProcess` core fn once implemented in
 * `@/services/Workdays/core/AttendanceProcesses`. It should:
 *   - look up the process by `processID` (scoped to the resolved employee)
 *   - compare `code` against the stored `verifyCode`
 *   - on match: dispatch the clock-in event and delete/expire the process
 *   - on mismatch: increment `failedAttempts` and return { success: false, reason: "invalid" }
 *   - if expired: return { success: false, reason: "expired" }
 */
export const verifyAttendanceCodeAction = async ({
  processID,
  code,
}: VerifyAttendanceCodeParams): Promise<VerifyAttendanceCodeResult> => {
  try {
    const employeeID = await resolveUserID({ strict: true });

    console.log("[v0] verifyAttendanceCode stub called:", {
      employeeID,
      processID,
      code,
    });

    // Placeholder until the domain logic is implemented.
    return { success: false, reason: "invalid" };
  } catch (error) {
    console.error("[v0] verifyAttendanceCode failed:", error);
    return { success: false };
  }
};
