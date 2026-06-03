"use client";

import { useTranslations } from "next-intl";

export const toCommon = () => {
  const t = useTranslations("common");

  return {
    actions: {
      processing: () => t("actions.processing"),
      new: () => t("actions.new"),
      save: () => t("actions.save"),
      discard: () => t("actions.discard"),
    }
  };
};
