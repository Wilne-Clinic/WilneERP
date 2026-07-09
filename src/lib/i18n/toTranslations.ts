"use client";

import { useTranslations } from "next-intl";

export const toTranslations = (modular: string) => {
  const m = useTranslations(modular);

  return {
    title: () =>
      m("title"),
    modular: () =>
      m("modular"),
    navigations: () => ({
      link: (key: string) => m(`navigations.${key}`),
      section: (section: string) => ({
        key: () => m(`navigations.${section}.key`),
        link: (key: string) => m(`navigations.${section}.${key}`),
      }),
    }),
    zone: (zone: string) => {
      const z = useTranslations(`${modular}.zones.${zone}`);

      return (key: string, values?: Record<string, string | number | Date> | undefined) =>
        z(key, values);
    },
  };
};
