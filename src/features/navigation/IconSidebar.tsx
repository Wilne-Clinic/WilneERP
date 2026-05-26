"use client";

import Link from "next/link";
import { UserCircleIcon } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { INavSection, INavUserType } from "./utils/metadata";

export function IconSidebar({ navs, user }: {
  navs: INavSection[];
  user: INavUserType | null;
}) {
  const pathname = usePathname();
  const flatNavs = navs.flatMap((section) =>
  section.items.map((item) => ({
    label: item.label,
    icon: item.icon,
    href: item.href || item.children?.[0]?.href || "#",
  }))
);


  return (
    <aside className="hidden md:flex w-20 bg-sidebar border-r border-sidebar-border flex-col items-center shrink-0">

      {/* Icon Sidebar - Navigations */}
      <nav className="flex-1 py-4 flex flex-col items-center gap-2 overflow-y-auto">
        {flatNavs.map((item, i) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={i}
              href={item.href}
              title={item.label}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
            >
              <item.icon className="w-6 h-6" weight={isActive ? "fill" : "regular"} />
            </Link>
          );
        })}
      </nav>

      {/* Icon Sidebar - User Profile */}
      {user && (
        <div className="p-3 border-t border-sidebar-border w-full flex justify-center">
          <div
            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-sidebar-accent/50 cursor-pointer transition-colors"
            title={`${user.name}`}
          >
            <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
          </div>
        </div>
      )}
    </aside>
  );
};
