// src/lib/serializeFormData.ts

import { toUTCDateString } from "@/lib/dt";

// Deterministic JSON with recursively sorted keys, so object fields compare
// equal regardless of key insertion order during dirty-checking.
const stableStringify = (value: unknown): string => {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "";
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  const entries = Object.keys(value as Record<string, unknown>)
    .sort()
    .map((k) => `${JSON.stringify(k)}:${stableStringify((value as Record<string, unknown>)[k])}`);
  return `{${entries.join(",")}}`;
};

// Flattens a form-data object into primitive-ish values (dates -> UTC date
// strings, nested objects -> stable JSON) so two snapshots can be compared
// with a plain JSON.stringify to detect unsaved changes.
export const serializeFormData = <T extends object>(
  data: T,
): Record<keyof T, string | number> => {
  const serialized = {} as Record<keyof T, string | number>;

  (Object.keys(data) as (keyof T)[]).forEach((field) => {
    const value = (data as Record<keyof T, unknown>)[field];

    if (value instanceof Date) {
      serialized[field] = toUTCDateString(value);
    } else if (value !== null && typeof value === "object") {
      serialized[field] = stableStringify(value);
    } else {
      serialized[field] = (value as string | number | undefined) ?? "";
    }
  });

  return serialized;
};
