"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageControlBarProps {
  /** Left zone: New button, breadcrumb, title, action icons */
  left: ReactNode;
  /** Center zone: Search bar. Hidden on mobile, visible on md+. Optional. */
  center?: ReactNode;
  /** Right zone: Pagination, view switchers, etc. Hidden on mobile, visible on md+. Optional. */
  right?: ReactNode;
  className?: string;
}

/**
 * Odoo-style page control bar with three explicit zones:
 * - Left  : always visible (New button + title + actions)
 * - Center: md+ only (search bar)
 * - Right : md+ only (pagination, view switchers)
 *
 * On mobile the bar collapses to left-only — matching Odoo's mobile pattern.
 */
export function PageControlBar({
  left,
  center,
  right,
  className,
}: PageControlBarProps) {
  return (
    <div
      className={cn(
        "flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background px-3",
        className,
      )}
    >
      {/* Left zone — always visible */}
      <div className="flex items-center gap-2">{left}</div>

      {/* Center zone — hidden on mobile */}
      {center && (
        <div className="hidden flex-1 items-center justify-center md:flex">
          {center}
        </div>
      )}

      {/* Right zone — hidden on mobile, pushed to far right */}
      {right && (
        <div className="ml-auto hidden items-center gap-2 md:flex">
          {right}
        </div>
      )}
    </div>
  );
}
