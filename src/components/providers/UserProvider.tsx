// src/components/providers/UserProvider.tsx

"use client";

import { createContext, useContext, ReactNode } from "react";
import { IUserIdentity } from "@/lib/identities/tokenize";

const UserContext = createContext<IUserIdentity | null>(null);

export const UserProvider = ({ user, children }: { user: IUserIdentity | null; children: ReactNode }) => {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
