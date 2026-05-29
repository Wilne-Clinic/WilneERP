import * as React from "react";

import { cn } from "@/lib/utils";

export interface PageTitleProps {
  /** Small uppercase breadcrumb-style label, e.g. "HR · Employees". */
  eyebrow?: string;
  /** Main page heading. */
  title: string;
  /** Optional supporting description shown under the title. */
  description?: string;
  /** Optional actions rendered on the right (buttons, links, etc.). */
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Reusable page header: an optional uppercase eyebrow, a bold title, and an
 * optional description, with room for right-aligned actions. Used across pages
 * to keep headings visually consistent.
 */
export function PageTitle({
  eyebrow,
  title,
  description,
  actions,
  className,
}: PageTitleProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-2xl font-semibold text-foreground text-balance">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
