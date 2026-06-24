"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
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

interface IUserNavigationProps {}

export const UserNavigation = ({}: IUserNavigationProps) => {
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const user = useUser();
  const [, startTransition] = useTransition();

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
              <div className="px-2 py-1.5">
                <p className="truncate text-sm font-medium text-popover-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuItem onClick={() => router.push(profileHref)}>
            <UserIcon />
            {tCommon("profile")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push("/settings")}>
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
