// src/features/auth/actions/session.ts

"use server";

import { cookies } from "next/headers";

export const storeRefreshToken = async (refresh: string) => {
  const cookieStore = await cookies();

  cookieStore.set("session_token", refresh, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
};
