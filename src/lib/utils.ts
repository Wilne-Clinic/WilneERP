// src/lib/utils.ts

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeMobile(mobile: string) {
  if (/[^0-9-\s]/.test(mobile)) {
    throw new Error(
      "Invalid mobile number format. Only local digits, hyphens, and spaces are allowed. Country codes are forbidden."
    );
  }

  return mobile.replace(/[-\s]/g, "");
};
