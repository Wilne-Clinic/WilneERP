import { resolveIdentity } from "@/lib/identities/resolveIdentity";

type ResolveUserIDOptions = {
  strict?: boolean;
};

export const resolveUserID = async (options?: ResolveUserIDOptions): Promise<string> => {
  const user = await resolveIdentity();

  if (user) {
    return user.employeeID;
  }

  if (options?.strict) {
    throw new Error("❌ State Mutation Rejected: An authenticated Employee ID is required for this event context.");
  }

  return "_SYSTEM";
};
