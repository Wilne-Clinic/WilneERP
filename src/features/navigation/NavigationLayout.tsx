"use client";

import { useState } from "react";
import { CaretRightIcon, ListIcon, UserCircleIcon } from "@phosphor-icons/react";
import { IconSidebar } from "@/features/navigation/IconSidebar";
import { INavigation, INavUserType } from "@/features/navigation/utils/metadata";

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

      {/* Icon Sidebar Wrapper */}
      <IconSidebar navs={navs} user={user} />

      {/* Flyover Sidebar */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ease-out ${isSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside className={`fixed left-0 top-0 bottom-0 z-40 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transform transition-transform duration-300 ease-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">

        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sidebar-accent/50 cursor-pointer transition-colors">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">Dr. Panitte</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">Administrator</p>
            </div>
            <CaretRightIcon className="w-4 h-4 text-sidebar-foreground/40 shrink-0" />
          </div>
        </div>

      </aside>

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
            <h1 className="font-heading text-lg md:text-xl font-semibold text-foreground">Dashboard</h1>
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
