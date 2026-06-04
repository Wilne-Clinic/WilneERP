import { resolveIdentity } from "./resolveIdentity";

export const resolveIdentityID = async (): Promise<string> => {
  const user = await resolveIdentity();

  if (user) {
  }

  return "**SYSTEM**";
};
