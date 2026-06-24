// src/lib/identities/cookies.ts

import { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

export const AccessTokenName = "access_token";
export const RefreshTokenName = "refresh_token";

export const ACCESS_TOKEN_MAX_AGE = 60 * 60;
export const REFRESH_TOKEN_MAX_AGE = 9 * 24 * 60 * 60;

export const cookieOptions: Partial<ResponseCookie> = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};

export const AccessTokenConfig = {
  ...cookieOptions,
  maxAge: ACCESS_TOKEN_MAX_AGE,
};

export const RefreshTokenConfig = {
  ...cookieOptions,
  maxAge: REFRESH_TOKEN_MAX_AGE,
};
