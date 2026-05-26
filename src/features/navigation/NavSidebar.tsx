"use client";

import Link from "next/link";
import { CaretDownIcon, CaretRightIcon, UserCircleIcon } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { INavigation, INavSection, INavUserType } from "./utils/metadata";
import { useState } from "react";

function Navigation({
  item,
  expandedNavs,
  onExpand,
  onNavigate,
}: {
  item: INavigation;
  expandedNavs: Record<string, boolean>;
  onExpand: (label: string) => void;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = expandedNavs[item.label];
  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => onExpand(item.label)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            }`}
        >
          <item.icon className="w-5 h-5 shrink-0" weight={isActive ? "fill" : "regular"} />
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge && (
            <span className="px-1.5 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
              {item.badge}
            </span>
          )}
          {isExpanded ? (
            <CaretDownIcon className="w-4 h-4 shrink-0" />
          ) : (
            <CaretRightIcon className="w-4 h-4 shrink-0" />
          )}
        </button>
        {isExpanded && (
          <div className="ml-4 mt-1 space-y-1 border-l border-sidebar-border pl-3">
            {item.children!.map((child) => (
              <Link
                key={child.label}
                href={child.href || "#"}
                onClick={onNavigate}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              >
                <child.icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{child.label}</span>
                {child.badge && (
                  <span className="px-1.5 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
                    {child.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href || "#"}
      onClick={onNavigate}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
        ? "bg-sidebar-accent text-sidebar-accent-foreground"
        : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        }`}
    >
      <item.icon className="w-5 h-5 shrink-0" weight={isActive ? "fill" : "regular"} />
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span className="px-1.5 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function NavSidebar({
  navs,
  user,
  isSidebarOpen,
  onSidebarOpen
}: {
  navs: INavSection[];
  user: INavUserType | null;
  isSidebarOpen: boolean;
  onSidebarOpen: (isOpen: boolean) => void;
}) {
  const [expandedNavs, setExpandedNavs] = useState<Record<string, boolean>>({});
  const handleExpand = (label: string) => {
    setExpandedNavs((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  }

  return (
    <div
      className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ease-out ${isSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      onClick={() => onSidebarOpen(false)}
    >
      <aside className={`fixed left-0 top-0 bottom-0 z-40 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transform transition-transform duration-300 ease-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/* Navigation Sections */}
        <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
          {navs.map((section, i) => (
            <div key={i}>
              <p className="px-3 mb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item, j) => (
                  <Navigation
                    key={j}
                    item={item}
                    expandedNavs={expandedNavs}
                    onExpand={handleExpand}
                    onNavigate={() => onSidebarOpen(false)}
                  />
                ))}
              </div>
            </div>
          ))}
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
