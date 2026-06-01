"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ChevronDown as ChevronDownIcon } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { IModular } from "@/lib/core/modular";
import { INavigationLink, INavigationSection } from "@/lib/core/navigation";
import { cn } from "@/lib/utils";

interface INavigationsTopbarProps {
  modular: IModular;
  pathname: string;
}

export function NavigationsTopbar({
  modular,
  pathname
}: INavigationsTopbarProps) {
  const tModular = useTranslations(modular.key);

  return (
    <nav
      aria-label={tModular("modular")}
      className="hidden md:flex items-center gap-1"
    >
      {modular.navigations.map((each) =>
        each.type === "link" ? (
          <NaviLink
            key={each.key}
            nav={each}
            label={tModular(`navigations.${each.key}`)}
            active={isActive(pathname, each.href)}
          />
        ) : (
          <NaviSection
            key={each.key}
            section={each}
            label={tModular(`navigations.${each.key}.key`)}
            active={each.children.some((child) => isActive(pathname, child.href))}
            toLabel={(nav) => tModular(`navigations.${each.key}.${nav.key}`)}
            pathname={pathname}
          />
        )
      )}
    </nav>
  );
}

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const NaviLink = ({
  nav,
  label,
  active,
}: {
  nav: INavigationLink;
  label: string;
  active: boolean;
}) => (
  <Link
    href={nav.href}
    aria-current={active ? "page" : undefined}
    className={cn(
      "rounded-md px-3 py-1 text-sm font-medium select-none transition-all duration-150",
      active
        ? "bg-muted text-foreground"
        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
    )}
  >
    {label}
  </Link>
);

const NaviSection = ({
  section,
  label,
  active,
  pathname,
  toLabel,
}: {
  section: INavigationSection;
  label: string;
  active: boolean;
  pathname: string;
  toLabel: (nav: INavigationLink) => string;
}) => (
  <DropdownMenu>
    <DropdownMenuTrigger
      render={
        <button
          className={cn(
            "inline-flex items-center gap-1 rounded-md px-3 py-1 text-sm font-medium select-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            active
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
          )}
        >
          {label}
          <ChevronDownIcon className="size-3.5 opacity-70" />
        </button>
      }
    />
    <DropdownMenuContent
      align="start"
      className="hidden md:block w-36 p-1"
    >
      {section.children.map((nav) => (
        <DropdownMenuItem
          key={nav.key}
          render={<Link href={nav.href} />}
          data-active={isActive(pathname, nav.href) || undefined}
          className="w-full cursor-pointer rounded-sm px-2.5 py-1 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[active=true]:text-primary data-[active=true]:font-medium"
        >
          {toLabel(nav)}
        </DropdownMenuItem>
      ))}

    </DropdownMenuContent>
  </DropdownMenu>
);
