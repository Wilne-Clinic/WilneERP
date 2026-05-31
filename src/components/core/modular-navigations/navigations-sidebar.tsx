"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  ChevronRight as ChevronRightIcon,
  LayoutGrid,
  X as XIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { IModular } from "@/lib/core/modular";
import { INavigationLink, INavigationSection } from "@/lib/core/navigation";
import { cn } from "@/lib/utils";

interface INavigationsSidebarProps {
  modular: IModular;
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NavigationsSidebar({
  modular,
  pathname,
  open,
  onOpenChange
}: INavigationsSidebarProps) {
  const tModular = useTranslations(modular.key);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" showCloseButton={false} className="w-72 p-0 flex flex-col h-full">
        <SheetHeader className="flex flex-row items-center justify-between border-b px-4 h-12 shrink-0">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/" />}
              aria-label="All Applications"
              onClick={() => onOpenChange(false)}
              className="flex size-8 p-0 shrink-0"
            >
              <LayoutGrid className="size-4" />
            </Button>
            <SheetTitle className="text-sm font-semibold tracking-tight text-foreground/90 select-none">
              {tModular("title")}
            </SheetTitle>
          </div>
          <SheetClose
            render={
              <Button variant="ghost" size="sm" className="size-8 p-0 rounded-md" />
            }
          >
            <XIcon className="size-4 text-muted-foreground" />
          </SheetClose>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto flex flex-col gap-0.5 p-2.5">
          {modular.navigations.map((each) =>
            each.type === "link" ? (
              <NaviLink
                key={each.key}
                nav={each}
                label={tModular(`navigations.${each.key}`)}
                active={isActive(pathname, each.href)}
                onNavigate={() => onOpenChange(false)}
              />
            ) : (
              <NaviSection
                key={each.key}
                section={each}
                label={tModular(`navigations.${each.key}.key`)}
                pathname={pathname}
                toLabel={(child) => tModular(`navigations.${each.key}.${child.key}`)}
                onNavigate={() => onOpenChange(false)}
              />
            ),
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const NaviLink = ({
  nav,
  label,
  active,
  onNavigate,
}: {
  nav: INavigationLink;
  label: string;
  active: boolean;
  onNavigate: () => void;
}) => (
  <Link
    href={nav.href}
    aria-current={active ? "page" : undefined}
    className={cn(
      "rounded-md px-3 py-2 text-sm font-medium transition-all duration-150",
      active
        ? "bg-secondary text-secondary-foreground font-semibold"
        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
    )}
    onClick={onNavigate}
  >
    {label}
  </Link>
);

const NaviSection = ({
  section,
  label,
  pathname,
  toLabel,
  onNavigate,
}: {
  section: INavigationSection;
  label: string;
  pathname: string;
  toLabel: (nav: INavigationLink) => string;
  onNavigate: () => void;
}) => {
  const [expanded, setExpanded] = useState(() =>
    section.children.some((child) => isActive(pathname, child.href)),
  );
  return (
    <div className="flex flex-col">
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-all duration-150 text-left",
          expanded
            ? "bg-muted/40 text-foreground"
            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
        )}
      >
        {label}
        <ChevronRightIcon
          className={cn("size-4 text-muted-foreground transition-transform duration-200", expanded && "rotate-90 text-foreground")}
        />
      </button>
      {expanded && (
        <div className="ml-2 flex flex-col gap-0.5 pl-3">
          {section.children.map((child) => (
            <Link
              key={child.key}
              href={child.href}
              onClick={onNavigate}
              aria-current={isActive(pathname, child.href) ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-all duration-150",
                isActive(pathname, child.href)
                  ? "bg-secondary font-medium text-secondary-foreground"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
              )}
            >
              {toLabel(child)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

