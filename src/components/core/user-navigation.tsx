"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import {
  UserCircleIcon,
  UserIcon,
  SettingsIcon,
  LogOutIcon,
  LanguagesIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/components/providers/UserProvider";
import { setLocale } from "@/i18n/setLocale";
import { locales, localeLabels, type Locale } from "@/i18n/locales";
import { signOut } from "@/features/auth/actions/signOut";

export const UserNavigation = () => {
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const user = useUser();
  const [isPending, startTransition] = useTransition();

  const profileHref = user ? `/hr/employees/${user.employeeID}` : "/hr";

  return (
    <div className="px-2">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              aria-label={tCommon("userNavs")}
              className="size-8 rounded-full p-0"
            >
              <UserCircleIcon className="size-5" />
            </Button>
          }
        />

        <DropdownMenuContent align="end" className="w-56">
          {user && (
            <>
              <DropdownMenuGroup>
                <DropdownMenuLabel className="flex flex-col gap-0.5 text-popover-foreground">
                  <span className="truncate text-sm font-medium">
                    {user.name}
                  </span>
                  <span className="truncate text-xs font-normal text-muted-foreground">
                    {user.email}
                  </span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuItem render={<Link href={profileHref} />}>
            <UserIcon />
            {tCommon("profile")}
          </DropdownMenuItem>

          <DropdownMenuItem render={<Link href="/settings" />}>
            <SettingsIcon />
            {tCommon("preferences")}
          </DropdownMenuItem>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <LanguagesIcon />
              {tCommon("language")}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup
                value={locale}
                onValueChange={(value) =>
                  startTransition(() => {
                    setLocale(value as Locale);
                  })
                }
              >
                {locales.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {localeLabels[option]}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            variant="destructive"
            disabled={isPending}
            onClick={() =>
              startTransition(() => {
                signOut();
              })
            }
          >
            <LogOutIcon />
            {tCommon("signOut")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
