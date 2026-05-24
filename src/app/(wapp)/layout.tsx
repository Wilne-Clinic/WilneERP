// src/app/(wapp)/layout.tsx

"use server";

import { NavigationLayout } from "@/features/navigation/NavigationLayout";
import { resolveNavigations } from "@/features/navigation/utils/resolveNavigations";

export default async function WappLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { navigations, user } = await resolveNavigations();

  return (
    <NavigationLayout
      navs={navigations}
      user={user}
    >
      {children}
    </NavigationLayout>
  );
}
