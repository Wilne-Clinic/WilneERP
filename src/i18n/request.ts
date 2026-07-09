import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { defaultLocale, isLocale, type Locale } from "./locales";

// Message namespaces, one per module. Add a new entry here when a module
// gets its own message file (e.g. "sales").
const namespaces = ["common", "hr"] as const;

// Modules listed here are split into per-zone source files under
// messages/<locale>/<namespace>/ instead of a single <namespace>.json.
// Each zone file's top-level keys are merged into that namespace's `zones`
// object, so the resulting shape is identical to the flat-file form:
// { modular, title, navigations, zones: { <zone>: {...}, ... } }.
// A zone's file must exist for every locale in `locales`.
const zonesByNamespace: Partial<Record<(typeof namespaces)[number], readonly string[]>> = {
  hr: ["employees", "departments", "reports"],
};

export default getRequestConfig(async () => {
  const store = await cookies();
  const cookieLocale = store.get("NEXT_LOCALE")?.value;
  const locale: Locale = isLocale(cookieLocale) ? cookieLocale : defaultLocale;

  // Load every namespace for the active locale and merge them into a single
  // namespaced messages object: { common: {...}, hr: {...} }.
  const entries = await Promise.all(
    namespaces.map(async (ns) => {
      const zones = zonesByNamespace[ns];
      if (!zones) {
        const mod = await import(`../messages/${locale}/${ns}.json`);
        return [ns, mod.default] as const;
      }

      const [moduleMod, ...zoneMods] = await Promise.all([
        import(`../messages/${locale}/${ns}/_module.json`),
        ...zones.map((zone) => import(`../messages/${locale}/${ns}/${zone}.json`)),
      ]);
      const zoneMessages = Object.assign({}, ...zoneMods.map((mod) => mod.default));
      return [ns, { ...moduleMod.default, zones: zoneMessages }] as const;
    }),
  );

  return {
    locale,
    messages: Object.fromEntries(entries),
  };
});
