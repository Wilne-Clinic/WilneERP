"use client";

import { useTranslations } from "next-intl";

/**
 * Page-level translation hook.
 * Scopes translation keys to: `{modular}.pages.{page}.*`
 *
 * Usage:
 * ```tsx
 * const t = usePageTranslations("hr", "employees");
 * t("new") // resolves to hr.pages.employees.new
 * ```
 */
export function usePageTranslations(modular: string, page: string) {
  const t = useTranslations(modular);

  return (key: string, ...args: Parameters<typeof t>) => {
    return t(`pages.${page}.${key}`, ...args);
  };
}
