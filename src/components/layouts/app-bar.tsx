"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, ChevronDown, User } from "lucide-react";
import { useTranslations } from "next-intl";
import type {
  IModularNavigation,
  INavigationLink,
  INavigationSection,
} from "@/lib/core/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface AppBarProps {
  navigation: IModularNavigation;
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppBar({ navigation }: AppBarProps) {
  const pathname = usePathname();
  const tCommon = useTranslations("common");
  const tModule = useTranslations(navigation.key);

  return (
    <header className="flex h-11 shrink-0 items-center gap-2 border-b border-border bg-background px-2">
      {/* Left: All Apps + Module name + Navigation */}
      <div className="flex items-center gap-1">
        {/* All Apps button */}
        <Button
          variant="default"
          size="sm"
          nativeButton={false}
          render={<Link href="/" />}
          aria-label={tCommon("allApps")}
          className="gap-1.5 px-2"
        >
          <LayoutGrid data-icon="inline-start" />
          {tCommon("allApps")}
        </Button>

        {/* Module name */}
        <span className="ml-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
          {tModule("title")}
        </span>

        {/* Separator */}
        <span className="mx-1 text-border">|</span>

        {/* Navigation items */}
        <nav aria-label={tModule("title")} className="flex items-center gap-0.5">
          {navigation.navigations.map((node) =>
            node.type === "link" ? (
              <NavLink
                key={node.key}
                node={node}
                label={tModule(node.key)}
                active={isActive(pathname, node.href)}
              />
            ) : (
              <NavSection
                key={node.key}
                node={node}
                label={tModule(node.key)}
                renderChildLabel={(child) => tModule(child.key)}
                active={node.children.some((child) =>
                  isActive(pathname, child.href),
                )}
                pathname={pathname}
              />
            ),
          )}
        </nav>
      </div>

      {/* Right: User profile */}
      <div className="ml-auto flex items-center">
        <Button
          variant="ghost"
          size="sm"
          aria-label={tCommon("userMenu")}
          className="size-8 rounded-full p-0"
        >
          <User className="size-4" />
        </Button>
      </div>
    </header>
  );
}

function NavLink({
  node,
  label,
  active,
}: {
  node: INavigationLink;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={node.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-2.5 py-1 text-sm font-medium transition-colors",
        active
          ? "bg-muted text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
}

function NavSection({
  node,
  label,
  renderChildLabel,
  active,
  pathname,
}: {
  node: INavigationSection;
  label: string;
  renderChildLabel: (child: INavigationLink) => string;
  active: boolean;
  pathname: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-2.5 py-1 text-sm font-medium transition-colors",
              active
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {label}
            <ChevronDown className="size-4" />
          </button>
        }
      />
      <DropdownMenuContent align="start">
        {node.children.map((child) => (
          <DropdownMenuItem
            key={child.key}
            render={<Link href={child.href} />}
            data-active={isActive(pathname, child.href) || undefined}
            className="data-[active]:text-primary"
          >
            {renderChildLabel(child)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
