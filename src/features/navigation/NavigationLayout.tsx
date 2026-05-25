"use client";

import { useState } from "react";
import { ListIcon } from "@phosphor-icons/react";
import { IconSidebar } from "@/features/navigation/IconSidebar";
import { INavigation, INavUserType } from "@/features/navigation/utils/metadata";
import { NavigationTitle } from "./NavigationTitle";
import { NavSidebar } from "./NavSidebar";

export function NavigationLayout({
  navs,
  user,
  children,
}: Readonly<{
  navs: INavigation[];
  user: INavUserType | null;
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background">

      {/* Icon Sidebar */}
      <IconSidebar navs={navs} user={user} />

      {/* Navigation Sidebar */}
      <NavSidebar navs={navs} user={user} isSidebarOpen={isSidebarOpen} onSidebarOpen={(isOpen) => setSidebarOpen(isOpen)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-0">

        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="w-9 h-9 rounded-md hover:bg-muted flex items-center justify-center transition-colors"
              aria-label="Toggle menu"
            >
              <ListIcon className="w-6 h-6 text-foreground" />
            </button>
            <NavigationTitle />
          </div>
          <div className="flex items-center gap-2 md:gap-3">

          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 bg-muted/30 pb-24 md:pb-6">
          {children}
        </main>
      </div>

    </div>
  );
}
