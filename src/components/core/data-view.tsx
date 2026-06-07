"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DataViewColumn<T> {
  /** Unique key for the column. */
  key: string;
  /** Header label. */
  header: string;
  /** Cell renderer. Receives the row item. */
  render: (item: T) => ReactNode;
  /** Tailwind width/flex classes for the column (applied to both header and cell). */
  className?: string;
  /** Responsive visibility: hide below the given breakpoint (e.g. "md" → hidden until md). */
  hideBelow?: "sm" | "md" | "lg" | "xl";
  /** When true, the column header is right-aligned. */
  align?: "left" | "right" | "center";
}

const HIDE_BELOW_CLASS: Record<NonNullable<DataViewColumn<unknown>["hideBelow"]>, string> = {
  sm: "hidden sm:flex",
  md: "hidden md:flex",
  lg: "hidden lg:flex",
  xl: "hidden xl:flex",
};

const ALIGN_CLASS: Record<NonNullable<DataViewColumn<unknown>["align"]>, string> = {
  left: "justify-start text-left",
  right: "justify-end text-right",
  center: "justify-center text-center",
};

interface DataViewProps<T> {
  items: T[];
  columns: DataViewColumn<T>[];
  /** Returns a stable key for each row. */
  rowKey: (item: T) => string;
  /** Optional row click handler. When provided, rows show pointer + hover affordance. */
  onRowClick?: (item: T) => void;
  /** Renders each item as a card (used on mobile). When omitted, a default card is built from columns. */
  renderCard?: (item: T) => ReactNode;
  /**
   * Controls which layout renders.
   * - "auto" (default): table on md+, cards below md.
   * - "list": always table.
   * - "card": always cards.
   */
  mode?: "auto" | "list" | "card";
  className?: string;
}

/**
 * Reusable data view. Renders a borderless table (divider-only rows) on md+ screens
 * and a stacked card list on smaller screens. Designed to be reused across data
 * types (employees, departments, etc.).
 */
export function DataView<T>({
  items,
  columns,
  rowKey,
  onRowClick,
  renderCard,
  mode = "auto",
  className,
}: DataViewProps<T>) {
  // Resolve responsive container classes per mode.
  const tableWrapClass =
    mode === "list" ? "block" : mode === "card" ? "hidden" : "hidden md:block";
  const cardWrapClass =
    mode === "card" ? "flex flex-col" : mode === "list" ? "hidden" : "flex flex-col md:hidden";

  return (
    <div className={cn("w-full", className)}>
      {/* ── Table view ── */}
      <div className={tableWrapClass}>
        {/* Header */}
        <div className="flex items-center border-b border-border px-3 py-2">
          {columns.map((col) => (
            <div
              key={col.key}
              className={cn(
                "flex min-w-0 items-center text-xs font-semibold text-muted-foreground",
                col.hideBelow && HIDE_BELOW_CLASS[col.hideBelow],
                col.align && ALIGN_CLASS[col.align],
                col.className ?? "flex-1"
              )}
            >
              <span className="truncate">{col.header}</span>
            </div>
          ))}
        </div>

        {/* Rows */}
        <div className="flex flex-col">
          {items.map((item) => (
            <div
              key={rowKey(item)}
              onClick={onRowClick ? () => onRowClick(item) : undefined}
              className={cn(
                "flex items-center border-b border-border px-3 py-2.5 text-sm text-foreground",
                onRowClick && "cursor-pointer hover:bg-muted/50"
              )}
            >
              {columns.map((col) => (
                <div
                  key={col.key}
                  className={cn(
                    "flex min-w-0 items-center",
                    col.hideBelow && HIDE_BELOW_CLASS[col.hideBelow],
                    col.align && ALIGN_CLASS[col.align],
                    col.className ?? "flex-1"
                  )}
                >
                  <span className="truncate">{col.render(item)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Card view ── */}
      <div className={cardWrapClass}>
        {items.map((item) => (
          <div
            key={rowKey(item)}
            onClick={onRowClick ? () => onRowClick(item) : undefined}
            className={cn(
              "border-b border-border px-3 py-3",
              onRowClick && "cursor-pointer hover:bg-muted/50"
            )}
          >
            {renderCard ? (
              renderCard(item)
            ) : (
              <div className="flex flex-col gap-1">
                {columns.map((col) => (
                  <div key={col.key} className="flex items-baseline gap-2 text-sm">
                    <span className="w-24 shrink-0 text-xs font-medium text-muted-foreground">
                      {col.header}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-foreground">
                      {col.render(item)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
