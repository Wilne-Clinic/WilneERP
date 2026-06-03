"use client";

import { useTranslations } from "next-intl";

export const toTranslations = (modular: string) => {
  const t = useTranslations(modular);

  return {
    title: () =>
      t("title"),
    modular: () =>
      t("modular"),
    navigations: () => ({
      link: (key: string) => t(`navigations.${key}`),
      section: (section: string) => ({
        key: () => t(`navigations.${section}.key`),
        link: (key: string) => t(`navigations.${section}.${key}`),
      }),
    }),
    pages: (page: string) => (key: string, values?: Record<string, string | number | Date> | undefined) =>
      t(`pages.${page}.${key}`, values),
  };
};
