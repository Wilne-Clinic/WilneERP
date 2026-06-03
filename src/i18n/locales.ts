// Supported locales for the app. Thai is the default + fallback, English secondary.
export const locales = ["th", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Cookie that stores the active locale (next-intl's conventional name).
export const localeCookieName = "NEXT_LOCALE";

// Human-readable labels for UI (language switcher, etc.).
export const localeLabels: Record<Locale, string> = {
  th: "ไทย",
  en: "English",
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}
