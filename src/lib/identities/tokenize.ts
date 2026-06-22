// src/lib/identities/tokenize.ts

import { SignJWT } from "jose";

const ACCESS_SECRET = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET);
const REFRESH_SECRET = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET);

const ALG = "HS256";
const RT_LIFETIME = "7d";

type SignAccessTokenParams = {

};

export const signAccessToken = async (params: SignAccessTokenParams) => {

};

type SignRefreshTokenParams = {
  sessionID: string;
};

export const signRefreshToken = async (params: SignRefreshTokenParams) =>
  new SignJWT({ session: params.sessionID })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(RT_LIFETIME)
    .sign(REFRESH_SECRET);
