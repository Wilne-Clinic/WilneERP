import { NavigationsMetadata } from "./metadata";

const DefaultTitle = "";

/**
 * Resolves the display title for a given URL pathname.
 * * @param pathname - The current URL path (e.g., "/hr")
 * @returns The matching title from metadata, or a fallback title if not found.
 */
export const resolveTitle = (pathname: string) => {
  const matched = NavigationsMetadata.filter((route) => (
    (pathname === route.href) || pathname.startsWith(`${route.href}/`)
  ));

  if (matched.length === 0) {
    return DefaultTitle;
  }

  return matched.sort((a, b) => b.href.length - a.href.length)[0].title;
};
