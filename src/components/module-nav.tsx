"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface ModuleNavProps {
  navigation: IModularNavigation;
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Responsive module navigation component.
 * - Desktop (md+): horizontal inline nav items with dropdown sections
 * - Mobile (<md): hamburger button that opens a left sheet flyover
 */
export function ModuleNav({ navigation }: ModuleNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const tModule = useTranslations(navigation.key);

  return (
    <>
      {/* Desktop: horizontal nav (hidden on mobile) */}
      <nav
        aria-label={tModule("title")}
        className="hidden items-center gap-0.5 md:flex"
      >
        {navigation.navigations.map((node) =>
          node.type === "link" ? (
            <DesktopNavLink
              key={node.key}
              node={node}
              label={tModule(node.key)}
              active={isActive(pathname, node.href)}
            />
          ) : (
            <DesktopNavSection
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

      {/* Mobile: hamburger + sheet (visible on mobile only) */}
      <div className="md:hidden">
        <Button
          variant="ghost"
          size="sm"
          aria-label="Open navigation"
          onClick={() => setMobileOpen(true)}
          className="size-8 p-0"
        >
          <Menu className="size-5" />
        </Button>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" showCloseButton={false} className="w-72 p-0">
            <SheetHeader className="flex-row items-center justify-between border-b px-4 py-3">
              <SheetTitle className="text-base font-semibold">
                {tModule("title")}
              </SheetTitle>
              <SheetClose
                render={
                  <Button variant="ghost" size="sm" className="size-8 p-0" />
                }
              >
                <X className="size-5" />
              </SheetClose>
            </SheetHeader>

            <nav className="flex flex-col gap-1 p-2">
              {navigation.navigations.map((node) =>
                node.type === "link" ? (
                  <MobileNavLink
                    key={node.key}
                    node={node}
                    label={tModule(node.key)}
                    active={isActive(pathname, node.href)}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ) : (
                  <MobileNavSection
                    key={node.key}
                    node={node}
                    label={tModule(node.key)}
                    renderChildLabel={(child) => tModule(child.key)}
                    pathname={pathname}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ),
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * Desktop Components (horizontal top-bar)
 * ───────────────────────────────────────────────────────────────────────────── */

function DesktopNavLink({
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

function DesktopNavSection({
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
            className="data-[active=true]:text-primary"
          >
            {renderChildLabel(child)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * Mobile Components (left sheet flyover)
 * ───────────────────────────────────────────────────────────────────────────── */

function MobileNavLink({
  node,
  label,
  active,
  onNavigate,
}: {
  node: INavigationLink;
  label: string;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={node.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-muted text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
}

function MobileNavSection({
  node,
  label,
  renderChildLabel,
  pathname,
  onNavigate,
}: {
  node: INavigationSection;
  label: string;
  renderChildLabel: (child: INavigationLink) => string;
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(() =>
    node.children.some((child) => isActive(pathname, child.href)),
  );

  return (
    <div className="flex flex-col">
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          "flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
          expanded
            ? "bg-muted/50 text-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
      >
        {label}
        <ChevronRight
          className={cn("size-4 transition-transform", expanded && "rotate-90")}
        />
      </button>
      {expanded && (
        <div className="ml-3 flex flex-col gap-0.5 border-l pl-3">
          {node.children.map((child) => (
            <Link
              key={child.key}
              href={child.href}
              onClick={onNavigate}
              aria-current={isActive(pathname, child.href) ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                isActive(pathname, child.href)
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {renderChildLabel(child)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
