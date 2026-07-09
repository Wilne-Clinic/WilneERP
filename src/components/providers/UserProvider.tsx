// src/components/providers/UserProvider.tsx

"use client";

import { createContext, useContext, ReactNode } from "react";
import { ICurrentUser } from "@/lib/identities/resolveUserIdentity";

const UserContext = createContext<ICurrentUser | null>(null);

export const UserProvider = ({ user, children }: { user: ICurrentUser | null; children: ReactNode }) => {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
