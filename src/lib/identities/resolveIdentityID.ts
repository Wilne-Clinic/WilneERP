import { getUserSession } from "./session";

export const resolveIdentityID = async (): Promise<string> => {
  const session = await getUserSession();

  if (!session)
    return "**system**";

  return session.sub;
};
