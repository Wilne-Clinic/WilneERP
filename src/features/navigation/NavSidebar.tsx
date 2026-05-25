"use client";

import Link from "next/link";
import { CaretRightIcon, UserCircleIcon } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { INavigation, INavUserType } from "./utils/metadata";

export function NavSidebar({
  navs,
  user,
  isSidebarOpen,
  onSidebarOpen
}: {
  navs: INavigation[];
  user: INavUserType | null;
  isSidebarOpen: boolean;
  onSidebarOpen: (isOpen: boolean) => void;
}) {
  const pathname = usePathname();

  return (
    <div
      className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ease-out ${isSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      onClick={() => onSidebarOpen(false)}
    >
      <aside className={`fixed left-0 top-0 bottom-0 z-40 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transform transition-transform duration-300 ease-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navs.map((item, i) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={i}
                href={item.href}
                onClick={() => onSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  }`}
              >
                <item.icon className="w-5 h-5 shrink-0" weight={isActive ? "fill" : "regular"} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sidebar-accent/50 cursor-pointer transition-colors">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">Administrator</p>
            </div>
            <CaretRightIcon className="w-4 h-4 text-sidebar-foreground/40 shrink-0" />
          </div>
        </div>

      </aside>
    </div>
  );
};
