"use client";

import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";

interface AppBarProps {
  /** Active module's i18n namespace, e.g. "hr". The module title is read from `<namespace>.title`. */
  moduleKey: string;
}

export function AppBar({ moduleKey }: AppBarProps) {
  const tCommon = useTranslations("common");
  const tModule = useTranslations(moduleKey);

  return (
    <header className="flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background px-3">
      <Button
        size="sm"
        nativeButton={false}
        render={<Link href="/" />}
        aria-label={tCommon("allApps")}
      >
        <LayoutGrid data-icon="inline-start" />
        {tCommon("allApps")}
      </Button>

      <div className="flex items-baseline gap-2">
        <span className="text-sm font-semibold text-foreground">
          {tCommon("appName")}
        </span>
        <span className="text-muted-foreground" aria-hidden="true">
          /
        </span>
        <span className="text-sm font-medium text-foreground">
          {tModule("title")}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <LanguageSwitcher />
        <span
          className="grid size-7 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
          aria-label={tCommon("userMenu")}
          role="img"
        >
          {tCommon("appName").charAt(0)}
        </span>
      </div>
    </header>
  );
}
