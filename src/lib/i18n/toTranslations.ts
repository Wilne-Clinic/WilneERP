"use client";

import { useTranslations } from "next-intl";

export const toTranslations = (modular: string) => {
  const t = useTranslations(modular);

  return {
    pages: (page: string) => (key: string, values?: Record<string, string | number | Date> | undefined) =>
      t(`pages.${page}.${key}`, values),
  };
};
