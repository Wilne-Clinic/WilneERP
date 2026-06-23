// src/proxy.ts

import { NextResponse, type NextRequest } from "next/server";
import { AccessTokenName, RefreshTokenName } from "@/services/Identities/types";
import { IUserData, verifyAccessToken, verifyRefreshToken } from "@/lib/identities/tokenize";

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|gif)$|api/auth/session).*)'
  ],
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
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

  if (!isAuthenticated && refreshToken) {
    const session = await verifyRefreshToken(refreshToken);

    if (session) {
      try {
        const baseURL = request.nextUrl.origin;

        const res = await fetch(`${baseURL}/api/auth/session`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionID: session.sessionID }),
        });

        if (res.ok) {
          const { token } = await res.json();
          const response = NextResponse.next();
          response.cookies.set(AccessTokenName, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60,
            path: "/",
          });

          if (pathname.startsWith("/auth")) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
          }

          if (userData) {
            response.headers.set("x-user-employee-id", userData.employeeID);
            response.headers.set("x-user-role", JSON.stringify(userData.roles || []));
          }

          return response;
        } else {
          const response = NextResponse.redirect(new URL("/auth/signin", request.url));
          response.cookies.delete(AccessTokenName);
          response.cookies.delete(RefreshTokenName);

          return response;
        }
      } catch (error) {
        console.error("──► Proxy Silent Refresh Exception: ", error);

        const response = NextResponse.redirect(new URL("/auth/signin", request.url));
        response.cookies.delete(AccessTokenName);
        response.cookies.delete(RefreshTokenName);
        return response;
      }
    } else {
      const response = NextResponse.redirect(new URL("/auth/signin", request.url));
      response.cookies.delete(AccessTokenName);
      response.cookies.delete(RefreshTokenName);
      return response;
    }
  }

  const isAuthPage = pathname.startsWith("/auth");

  if (!isAuthenticated) {
    if (!isAuthPage) {
      const signInURL = new URL("/auth/signin", request.url);
      const response = NextResponse.redirect(signInURL);
      response.cookies.delete(AccessTokenName);
      response.cookies.delete(RefreshTokenName);
      return response;
    }
    return NextResponse.next();
  }

  if (isAuthPage) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  const response = NextResponse.next();
  if (userData) {
    response.headers.set("x-user-employee-id", userData.employeeID);
    response.headers.set("x-user-role", JSON.stringify(userData.roles || []));
  }

  return response;
};
