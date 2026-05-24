import { getUserSession } from "@/lib/identities/session";
import { NavigationsMetadata, INavUserType } from "./metadata";

export const resolveNavigations = async () => {
  const session = await getUserSession();
  const user: INavUserType | null = session ? {
    _id: session.sub,
    email: session.email,
    name: session.name,
    roles: session.roles,
    permissions: session.permissions,
  } : null;

  return {
    navigations: NavigationsMetadata,
    user,
  };
};
