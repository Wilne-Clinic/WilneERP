// src/lib/identities/session.ts

import { cookies } from "next/headers";
import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { signAccessToken, signRefreshToken, verifyToken, ACCESS_LIFETIME, REFRESH_LIFETIME } from "./tokenizeJWT";

export const ACCESS_COOKIE_NAME = "token";
export const REFRESH_COOKIE_NAME = "daxc_refresh";
const StateType = "IdentitySessions";

export interface IIdentitySession {
  _id: string;
  aggregateID: string;
  isValid: boolean;
  createdAt: Date;
  expiresAt: Date;
}

const getCookieOptions = (maxAgeInSeconds: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: maxAgeInSeconds,
});

const toIdentityToken = (account: IIdentityAccount) => ({
  sub: account._id,
  email: account.email,
  name: account.name,
  roles: account.roles || [],
  permissions: account.permissions || {},
});

export async function issueUserSession(account: IIdentityAccount, tokenID: string = crypto.randomUUID()): Promise<void> {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 1000 * 60 * 60 * 24 * REFRESH_LIFETIME);

  const SessionStore = await connectStateStore<IIdentitySession>(StateType);
  await SessionStore.insertOne({
    _id: tokenID,
    aggregateID: account._id,
    isValid: true,
    createdAt: now,
    expiresAt,
  });

  const accessToken = await signAccessToken(toIdentityToken(account));
  const refreshToken = await signRefreshToken(account._id, tokenID);

  const cookieStore = await cookies();
  cookieStore.set(ACCESS_COOKIE_NAME, accessToken, getCookieOptions(60 * ACCESS_LIFETIME));
  cookieStore.set(REFRESH_COOKIE_NAME, refreshToken, getCookieOptions(60 * 60 * 24 * REFRESH_LIFETIME));
}

export async function refreshUserSession() {
  try {
    const cookieStore = await cookies();
    const refreshTokenCookie = cookieStore.get(REFRESH_COOKIE_NAME)?.value;

    if (!refreshTokenCookie) {
      return { success: false, error: "Refresh token profile missing." };
    }

    const rf_payloads = await verifyToken(refreshTokenCookie);
    if (!rf_payloads || !rf_payloads.jti || !rf_payloads.sub) {
      return { success: false, error: "Invalid or altered refresh token metadata." };
    }

    const SessionStore = await connectStateStore<{ _id: string; isValid: boolean }>("IdentitySessions");
    const activeSession = await SessionStore.findOne({ _id: rf_payloads.jti, isValid: true });

    if (!activeSession) {
      return { success: false, error: "Session has been explicitly revoked or is no longer valid." };
    }

    const AccountStore = await connectStateStore<IIdentityAccount>("IdentityAccounts");
    const account = await AccountStore.findOne({ _id: rf_payloads.sub });

    if (!account || account.status !== "ACTIVE") {
      return { success: false, error: "Associated worker profile is suspended or inaccessible." };
    }

    const accessToken = await signAccessToken(toIdentityToken(account));
    cookieStore.set(ACCESS_COOKIE_NAME, accessToken, getCookieOptions(60 * ACCESS_LIFETIME));

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to rotate access token window.",
    };
  }
}

export async function destroyUserSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_COOKIE_NAME);
  cookieStore.delete(REFRESH_COOKIE_NAME);
}

export async function getUserSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE_NAME)?.value;

  if (!token) return null;

  const payloads = await verifyToken(token);

  if (!payloads) return null;

  return payloads;
}
