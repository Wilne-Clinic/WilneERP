// src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { resolveUser } from "@/lib/identities/resolveUser";
import { UserProvider } from "@/components/providers/UserProvider";

const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-sans' });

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
  const user = await resolveUser();

  return (
    <html
      lang={locale}
      className={cn("h-full w-full overflow-hidden antialiased", geistSans.variable, geistMono.variable, "font-sans", ibmPlexSans.variable)}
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
