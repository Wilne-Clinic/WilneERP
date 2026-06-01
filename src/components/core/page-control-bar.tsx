"use client";

import type { ReactNode } from "react";
import { Plus, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageControlBarProps {
  /** Page title displayed after the New button */
  title: string;
  /** Callback when New button is clicked; if omitted, New button is hidden */
  onNew?: () => void;
  /** Label for New button (default: "New") */
  newLabel?: string;
  /** Callback when search query changes; if omitted, search is hidden */
  onSearch?: (query: string) => void;
  /** Placeholder text for search input */
  searchPlaceholder?: string;
  /** Whether to show settings gear icon next to title */
  showSettings?: boolean;
  /** Callback when settings icon is clicked */
  onSettings?: () => void;
  /** Right-side slot for page-specific controls (pagination, view switchers, etc.) */
  children?: ReactNode;
  /** Additional className for the container */
  className?: string;
}

/**
 * Odoo-style page control bar with three zones:
 * - Left: New button + Page title + Settings gear
 * - Center: Search bar
 * - Right: Page-specific controls (passed as children)
 */
export function PageControlBar({
  title,
  onNew,
  newLabel = "New",
  onSearch,
  searchPlaceholder = "Search...",
  showSettings = false,
  onSettings,
  children,
  className,
}: PageControlBarProps) {
  return (
    <div
      className={cn(
        "flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background px-3",
        className,
      )}
    >
      {/* Left zone: New button + Title + Settings */}
      <div className="flex items-center gap-2">
        {onNew && (
          <Button variant="default" size="sm" onClick={onNew} className="gap-1">
            <Plus data-icon="inline-start" />
            {newLabel}
          </Button>
        )}
        <h1 className="text-sm font-semibold text-foreground">{title}</h1>
        {showSettings && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onSettings}
            className="size-7 p-0 text-muted-foreground hover:text-foreground"
          >
            <Settings className="size-4" />
          </Button>
        )}
      </div>

      {/* Center zone: Search */}
      {onSearch && (
        <div className="flex flex-1 justify-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearch(e.target.value)}
              className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      )}

      {/* Right zone: Page-specific controls (children) */}
      {children && (
        <div className="ml-auto flex items-center gap-2">{children}</div>
      )}
    </div>
  );
}
