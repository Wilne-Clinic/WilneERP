"use client";

import { ReactNode, useMemo, useState } from "react";
import { CheckIcon, SlidersHorizontalIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export interface IDataListColumn<T> {
  key: string;
  label: string;
  render: (item: T) => ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
  /** Always shown and excluded from the column picker. */
  pinned?: boolean;
  /** Whether the column is shown by default in the column picker. */
  defaultVisible?: boolean;
}

interface IDataListProps<T> {
  list: T[];
  columns: IDataListColumn<T>[];
  onItemClick?: (item: T) => void;
  className?: string;
}

const EMPTY = "—";

export const DataList = <T extends { _id: string; }>({
  list,
  columns,
  onItemClick,

  className,
}: IDataListProps<T>) => {
  // User toggles, keyed by column key. Pinned/default visibility is derived
  // from `columns` so the state stays in sync when columns change.
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [activeIDs, setActiveIDs] = useState<string[]>([]);

  const selected = useMemo(
    () =>
      columns.reduce<Record<string, boolean>>((result, column) => {
        result[column.key] = column.pinned
          ? true
          : (overrides[column.key] ?? column.defaultVisible ?? false);
        return result;
      }, {}),
    [columns, overrides]
  );

  const visibleColumns = useMemo(
    () => columns.filter((column) => selected[column.key]),
    [columns, selected]
  );

  const pickerColumns = useMemo(
    () => columns.filter((column) => !column.pinned),
    [columns]
  );

  const handleToggleRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();

    const nextIDs = activeIDs.includes(id)
      ? activeIDs.filter((each) => each !== id)
      : [...activeIDs, id];

    setActiveIDs(nextIDs);
  };

  const alignClass = (align?: IDataListColumn<T>["align"]) =>
    align === "right"
      ? "justify-end text-right"
      : align === "center"
        ? "justify-center text-center"
        : "justify-start text-left";

  return (
    <div className={className}>
      <div className="flex items-center gap-2 h-8 border-b border-border px-2 py-1 bg-muted">
        <div className="flex w-8 shrink-0 px-1">
          <ColumnsConfigs
            columns={pickerColumns}
            selected={selected}
            onToggle={(key) =>
              setOverrides((prev) => ({ ...prev, [key]: !selected[key] }))
            }
          />
        </div>
        {visibleColumns.map((column) => (
          <div
            key={column.key}
            className={cn(
              "flex flex-1 min-w-0 items-center text-xs font-semibold text-muted-foreground",
              alignClass(column.align),
              column.className
            )}
          >
            <span className="truncate">{column.label}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        {list.map((item) => {
          const isIncluded = activeIDs.includes(item._id);
          return (
            <div
              key={item._id}
              onClick={onItemClick ? () => onItemClick(item) : undefined}
              className={cn(
                "flex items-center gap-2 border-b border-border px-2 py-2 bg-background",
                onItemClick && "cursor-pointer hover:bg-muted/50"
              )}
            >
              <div
                className="flex w-8 shrink-0 items-center justify-center h-full py-1"
                onClick={(e) => handleToggleRow(item._id, e)}
              >
                <span
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
                    isIncluded
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input"
                  )}
                >
                  {isIncluded && (<CheckIcon className="size-3" strokeWidth={3} />)}
                </span>
              </div>
              {visibleColumns.map((column) => (
                <div
                  key={column.key}
                  className={cn(
                    "flex flex-1 min-w-0 items-center text-sm text-foreground",
                    alignClass(column.align),
                    column.className
                  )}
                >
                  <span className="truncate">{column.render(item) || EMPTY}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface IColumnsConfigsProps<T> {
  columns: IDataListColumn<T>[];
  selected: Record<string, boolean>;
  onToggle: (key: string) => void;
}

const ColumnsConfigs = <T,>({
  columns,
  selected,
  onToggle,
}: IColumnsConfigsProps<T>) => (
  <Popover>
    <PopoverTrigger
      render={
        <Button
          variant="ghost"
          className="size-6 p-0 text-muted-foreground"
        >
          <SlidersHorizontalIcon className="size-4" />
        </Button>
      }
    />
    <PopoverContent align="start" className="w-60 gap-0 p-1">
      <div className="max-h-80 overflow-y-auto">
        {columns.map((column) => (
          <button
            key={column.key}
            type="button"
            onClick={() => onToggle(column.key)}
            className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
          >
            <span
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
                selected[column.key]
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input"
              )}
            >
              {selected[column.key] && (<CheckIcon className="size-3" strokeWidth={3} />)}
            </span>
            <span className="truncate">{column.label}</span>
          </button>
        ))}
      </div>
    </PopoverContent>
  </Popover>
);
