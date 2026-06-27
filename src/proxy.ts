// src/proxy.ts

import { NextResponse, type NextRequest } from "next/server";
import { IUserData, verifyAccessToken, verifyRefreshToken } from "@/lib/identities/tokenize";
import { AccessTokenConfig, AccessTokenName, RefreshTokenConfig, RefreshTokenName } from "@/lib/identities/cookies";

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|gif)$|api/auth/session).*)',
  ],
};

const DefaultPage = "/";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // TODO: TEMPORARY — allow /sample/... without authentication for UI previews.
  // Remove this bypass before shipping.
  if (pathname.startsWith("/sample")) {
    return NextResponse.next();
  }

  const isAuthPage = pathname.startsWith("/auth");
  const isSetupPage = pathname === "/setup";

  const accessToken = request.cookies.get(AccessTokenName)?.value;
  const refreshToken = request.cookies.get(RefreshTokenName)?.value;

  let userData: IUserData | null = null;
  let isAuthenticated = false;

  if (accessToken) {
    userData = await verifyAccessToken(accessToken);

    if (userData) {
      isAuthenticated = true;
    }
  }

  if (!isAuthenticated && refreshToken && !isAuthPage) {
    const session = await verifyRefreshToken(refreshToken);

    if (session && session.sessionID) {
      try {
        const baseURL = request.nextUrl.origin;
        const res = await fetch(`${baseURL}/api/auth/session`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionID: session.sessionID }),
        });

        if (res.ok) {
          const { token, user, refreshToken: renewedRefreshToken } = await res.json();
          request.cookies.set(AccessTokenName, token);

          const response = isSetupPage
            ? NextResponse.redirect(new URL(DefaultPage, request.url))
            : NextResponse.next({
              request: {
                headers: new Headers(request.headers),
              },
            });

          response.cookies.set(AccessTokenName, token, AccessTokenConfig);

          if (renewedRefreshToken) {
            response.cookies.set(RefreshTokenName, renewedRefreshToken, RefreshTokenConfig);
          }

          if (user) {
            response.headers.set("x-user-employee-id", user.employeeID);
            response.headers.set("x-user-roles", JSON.stringify(user.roles || []));
          }

          return response;
        }
      } catch (error) {
        console.error("──► Proxy Silent Refresh Exception: ", error);
      }
    }

    return forceSignOut(request);
  }

  if (!isAuthenticated) {
    if (!isAuthPage && !isSetupPage) {
      return forceSignOut(request);
    }
    return NextResponse.next();
  }

  // FOR AUTHENTICATED
  if (isAuthPage || isSetupPage) {
    return NextResponse.redirect(new URL(DefaultPage, request.url));
  }

  const response = NextResponse.next();

  if (userData) {
    response.headers.set("x-user-employee-id", userData.employeeID);
    response.headers.set("x-user-roles", JSON.stringify(userData.roles || []));
  }

  return response;
};

const forceSignOut = (request: NextRequest) => {
  const response = NextResponse.redirect(new URL("/auth/signin", request.url));
  response.cookies.delete(AccessTokenName);
  response.cookies.delete(RefreshTokenName);
  return response;
};
