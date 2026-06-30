// src/lib/identities/tokenize.ts

import { jwtVerify, SignJWT } from "jose";

const ACCESS_SECRET = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET);
const REFRESH_SECRET = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET);

const ALG = "HS256";
const AT_LIFETIME = "1h";
const RT_LIFETIME = "9d";

export interface IUserData {
  employeeID: string;
  identityID: string;
  email: string;
  name: string;
  department: string;
  permissions: Record<string, any>;
  roles: string[];
};

export const signAccessToken = async ({
  employeeID,
  identityID,
  email,
  name,
  permissions,
  roles,
  sessionID,
}: IUserData & { sessionID: string; }) =>
  new SignJWT({
    employeeID,
    identityID,
    email,
    name,
    permissions,
    roles,
  })
    .setSubject(sessionID)
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(AT_LIFETIME)
    .sign(ACCESS_SECRET);

export const verifyAccessToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(token, ACCESS_SECRET);
    return payload as unknown as IUserData;
  } catch {
    return null;
  }
};

export interface ISession {
  sessionID: string;
};

export const signRefreshToken = async (params: ISession) =>
  new SignJWT({
    sessionID: params.sessionID,
  })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(RT_LIFETIME)
    .sign(REFRESH_SECRET);

export const verifyRefreshToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(token, REFRESH_SECRET);
    return payload as { sessionID: string; };
  } catch {
    return null;
  }
};
