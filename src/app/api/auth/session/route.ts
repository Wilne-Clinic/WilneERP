// src/app/api/auth/session/route.ts

import { NextResponse } from "next/server";
import { getByID as getCredentialByID } from "@/services/Identities/projections/IdentityCredentials/qr/getByID";
import { getByID as getSessionByID } from "@/services/Identities/projections/IdentitySessions/qr/getByID";
import { signAccessToken, signRefreshToken } from "@/lib/identities/tokenize";
import { extendExpiresAt } from "@/services/Identities/projections/IdentitySessions/qr/extendExpiresAt";

const ROTATE_REFRESH_TOKEN_DAYS = 2.5;

export const POST = async (request: Request) => {
  try {
    const { sessionID } = await request.json();

    if (!sessionID) {
      return NextResponse.json({ error: "Missing session ID reference" }, { status: 400 });
    }

    const session = await getSessionByID({ _id: sessionID });
    if (!session || (session.expiresAt && new Date() > new Date(session.expiresAt))) {
      return NextResponse.json({ authenticated: false, error: "Session expired or invalid" }, { status: 401 });
    }

    const credential = await getCredentialByID({ _id: session.identityID });
    if (!credential || credential.status !== "Active") {
      return NextResponse.json({ authenticated: false, error: "Account access restricted" }, { status: 401 });
    }

    // :: BEGIN SESSION EXTEND ::
    let refreshToken: string | undefined = undefined;
    const expiresAtMS = new Date(session.expiresAt).getTime();
    if ((expiresAtMS - Date.now()) < (ROTATE_REFRESH_TOKEN_DAYS * 24 * 3600 * 1000)) {
      await extendExpiresAt({
        _id: sessionID,
        _updatedBy: session.employeeID,
      });
      refreshToken = await signRefreshToken({ sessionID });
    }
    // :: END SESSION EXTEND ::

    const { employeeID, permissions, roles } = session;
    const accessToken = await signAccessToken({
      employeeID,
      permissions,
      roles,
    });

    return NextResponse.json({
      token: accessToken,
      ...(refreshToken && { refreshToken })
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Session Pipeline Error" }, { status: 500 });
  }
};
