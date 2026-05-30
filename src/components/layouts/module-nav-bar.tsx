"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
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

interface ModuleNavBarProps {
  navigation: IModularNavigation;
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function ModuleNavBar({ navigation }: ModuleNavBarProps) {
  const pathname = usePathname();
  const t = useTranslations(navigation.key);

  return (
    <nav
      aria-label={t("title")}
      className="flex h-10 shrink-0 items-center gap-1 border-b border-border bg-background px-3"
    >
      {navigation.navigations.map((node) =>
        node.type === "link" ? (
          <NavLink
            key={node.key}
            node={node}
            label={t(node.key)}
            active={isActive(pathname, node.href)}
          />
        ) : (
          <NavSection
            key={node.key}
            node={node}
            label={t(node.key)}
            renderChildLabel={(child) => t(child.key)}
            active={node.children.some((child) =>
              isActive(pathname, child.href),
            )}
            pathname={pathname}
          />
        ),
      )}
    </nav>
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
        "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-muted text-primary"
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
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "px-3 py-1.5 text-sm font-medium",
              active
                ? "bg-muted text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          />
        }
      >
        {label}
        <ChevronDown data-icon="inline-end" />
      </DropdownMenuTrigger>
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
