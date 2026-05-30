"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { Languages } from "lucide-react";
import { setLocale } from "@/i18n/setLocale";
import { locales, localeLabels, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const activeLocale = useLocale() as Locale;
  const t = useTranslations("common");
  const [isPending, startTransition] = useTransition();

  function onSelect(locale: Locale) {
    if (locale === activeLocale) return;
    startTransition(() => {
      setLocale(locale);
    });
  }

  return (
    <div className="inline-flex items-center gap-2">
      <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
      <span className="sr-only">{t("language")}</span>
      <div
        role="group"
        aria-label={t("language")}
        className="inline-flex items-center rounded-md border border-border p-0.5"
      >
        {locales.map((locale) => (
          <button
            key={locale}
            type="button"
            onClick={() => onSelect(locale)}
            disabled={isPending}
            aria-pressed={locale === activeLocale}
            className={cn(
              "rounded-sm px-2.5 py-1 text-sm font-medium transition-colors disabled:opacity-60",
              locale === activeLocale
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {localeLabels[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}
