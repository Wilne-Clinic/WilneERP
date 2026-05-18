// src/lib/identities/tokenizeJWT.ts

import { JWTPayload, jwtVerify, SignJWT } from "jose";

export const ACCESS_LIFETIME = 15;
export const REFRESH_LIFETIME = 7;
const ALGORITHM = "HS256";

const jwtSecret = () => {
  const _secret = process.env.JWT_SECRET;

  if (!_secret) {
    throw new Error("CRITICAL SECURITY ERROR: JWT_SECRET environment variable is not defined!");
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

export const signAccessToken = async (identity: IIdentityPayloads) => {
  return await new SignJWT({ ...identity })
    .setProtectedHeader({ alg: ALGORITHM })
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_LIFETIME}m`)
    .sign(jwtSecret());
};

export const signRefreshToken = async (aggregateID: string, tokenID: string) => {
  return await new SignJWT({})
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(aggregateID)
    .setJti(tokenID)
    .setIssuedAt()
    .setExpirationTime(`${REFRESH_LIFETIME}d`)
    .sign(jwtSecret());
}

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
