"use client";

import Link from "next/link";
import { LayoutGrid, User } from "lucide-react";
import { useTranslations } from "next-intl";
import type { IModularNavigation } from "@/lib/core/navigation";
import { Button } from "@/components/ui/button";
import { ModuleNav } from "@/components/module-nav";

interface AppBarProps {
  navigation: IModularNavigation;
}

export function AppBar({ navigation }: AppBarProps) {
  const tCommon = useTranslations("common");
  const tModule = useTranslations(navigation.key);

  return (
    <header className="flex h-11 shrink-0 items-center gap-2 bg-background px-2">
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
          <span className="hidden sm:inline">{tCommon("allApps")}</span>
        </Button>

        {/* Module name */}
        <span className="ml-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
          {tModule("title")}
        </span>

        {/* Separator (hidden on mobile) */}
        <span className="mx-1 hidden text-border md:inline">|</span>

        {/* Navigation (responsive: horizontal on desktop, hamburger on mobile) */}
        <ModuleNav navigation={navigation} />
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
