// src/lib/identities/tokenizeJWT.ts

import { JWTPayload, jwtVerify, SignJWT } from "jose";

const LIFETIME = "8h";
const ALGORITHM = "HS256";

const jwtSecret = () => {
  const _secret = process.env.JWT_SECRET;

  // Enforce strict environment checking
  if (!_secret) {
    // Warn the developer locally so they aren't surprised later
    console.warn("⚠️ WARNING: JWT_SECRET is missing. Falling back to insecure default key for local development.");
    throw new Error("CRITICAL SECURITY ERROR: JWT_SECRET environment variable is not defined in production!");
  }

  return new TextEncoder().encode(_secret);
};

export interface IIdentityPayloads extends JWTPayload {
  sub: string;
  email: string;
  name: string;
  roles: string[];
  permissions: Record<string, number>;
}

export const signToken = async (identity: IIdentityPayloads) => {
  const jwt = await (new SignJWT({ ...identity })
    .setProtectedHeader({ alg: ALGORITHM })
    .setIssuedAt()
    .setExpirationTime(LIFETIME)
    .sign(jwtSecret()));

  return jwt;
};

export const verifyToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(token, jwtSecret(), {
      algorithms: [ALGORITHM],
    });

    return payload as IIdentityPayloads;
  } catch {
    return null;
  }
};
