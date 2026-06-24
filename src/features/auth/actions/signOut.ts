"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AccessTokenName, RefreshTokenName } from "@/lib/identities/cookies";

// Clears the session cookies and returns the user to the sign-in page.
// Mirrors the cookie names cleared by proxy.ts `forceSignOut`.
export async function signOut() {
  const store = await cookies();
  store.delete(AccessTokenName);
  store.delete(RefreshTokenName);

  redirect("/auth/signin");
}
