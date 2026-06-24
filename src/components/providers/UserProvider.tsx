// src/components/providers/UserProvider.tsx

"use client";

import { createContext, useContext, ReactNode } from "react";
import { IUserData } from "@/lib/identities/tokenize";

const UserContext = createContext<IUserData | null>(null);

export const UserProvider = ({ user, children }: { user: IUserData | null; children: ReactNode }) => {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
