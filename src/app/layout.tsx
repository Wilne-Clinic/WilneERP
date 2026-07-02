// src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Sarabun } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { Toaster } from "@/components/ui/sonner";
import { UserProvider } from "@/components/providers/UserProvider";
import { resolveUserIdentity } from "@/lib/identities/resolveUserIdentity";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sarabun",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wilne ERP",
  description: "Driven Preformance",
};

const RootLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const locale = await getLocale();
  const user = await resolveUserIdentity();

  return (
    <html
      lang={locale}
      className={cn(
        "h-full w-full overflow-hidden antialiased font-sans",
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        sarabun.variable,
      )}
    >
      <body className="h-full w-full flex flex-col">
        <NextIntlClientProvider>
          <UserProvider user={user}>
            <div className="h-full w-full flex flex-col flex-1 min-h-0 min-w-0">
              {children}
            </div>
          </UserProvider>
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
