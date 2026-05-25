"use client";

import { usePathname } from "next/navigation";
import { resolveTitle } from "./utils/resolveTitle";

export function NavigationTitle() {
  const pathname = usePathname();
  const title = resolveTitle(pathname);

  return (
    <h1 className="font-heading text-lg md:text-xl font-semibold text-foreground">{title}</h1>
  );
}
