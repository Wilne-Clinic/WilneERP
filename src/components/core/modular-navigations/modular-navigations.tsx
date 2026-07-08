"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGridIcon, MenuIcon } from "lucide-react";
import { toTranslations } from "@/lib/i18n/toTranslations";
import { IModular } from "@/lib/core/modular";
import { Button } from "@/components/ui/button";
import { NavigationsTopbar } from "./navigations-topbar";
import { NavigationsSidebar } from "./navigations-sidebar";

interface IModularNavigationsProps {
  modular: IModular;
}

export function ModularNavigations({ modular }: IModularNavigationsProps) {
  const [open, setOpen] = useState(false);
  const t = toTranslations(modular.key);
  const pathname = usePathname();

  return (
    <div className="flex flex-1 items-center gap-1.5 px-2">
      <Button
        variant="ghost"
        size="sm"
        render={<Link href="/" />}
        nativeButton={false}
        aria-label="All Applications"
        className="hidden md:flex size-8 p-0 shrink-0"
      >
        <LayoutGridIcon className="size-5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        aria-label="Open Navigations"
        onClick={() => setOpen(true)}
        className="flex md:hidden size-8 p-0 shrink-0"
      >
        <MenuIcon className="size-5" />
      </Button>

      <span className="mr-3 min-w-16 flex shrink-0 items-center text-base font-medium text-foreground select-none">
        {t.title()}
      </span>

      <NavigationsTopbar
        modular={modular}
        pathname={pathname}
      />

      <NavigationsSidebar
        modular={modular}
        pathname={pathname}
        onOpenChange={setOpen}
        open={open}
      />
    </div>
  );
}
