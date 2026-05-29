import * as React from "react";

import { cn } from "@/lib/utils";

export interface SectionBoxProps {
  /** Section heading shown at the top of the card. */
  title: string;
  /** Optional supporting copy rendered under the title. */
  description?: string;
  /** Optional element rendered on the right side of the header (e.g. an action button). */
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * A titled card that groups related content. Reusable across the app for
 * form sections, settings panels, and detail blocks.
 */
export function SectionBox({
  title,
  description,
  action,
  children,
  className,
}: SectionBoxProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm",
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-heading text-base font-semibold text-foreground">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children}
    </section>
  );
}
