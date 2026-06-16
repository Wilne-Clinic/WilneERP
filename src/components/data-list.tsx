"use client";

import { ReactNode, useMemo, useState } from "react";
import { CheckIcon, SlidersHorizontalIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "./ui/button";

export interface IDataListColumn<T> {
  key: string;
  label: string;
  render: (item: T) => ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
  select?: boolean;
}

interface IDataListProps<T> {
  list: T[];
  columns: IDataListColumn<T>[];
  onItemClick?: (item: T) => void;
  className?: string;
}

const EMPTY = "—";

export const DataList = <T,>({
  list,
  columns,
  onItemClick,
  className,
}: IDataListProps<T>) => {
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    columns.reduce<Record<string, boolean>>((result, column) => {
      result[column.key] = column.select ?? false;
      return result;
    }, {})
  );

  const visibleColumns = useMemo(
    () => columns.filter((column) => selected[column.key]),
    [columns, selected]
  );

  return (
    <div className={className}>
      <div className="flex items-center h-8 border-b border-border px-3 py-1 bg-muted">
        {visibleColumns.map((column) => (
          <div
            key={column.key}
            className={cn(
              "flex flex-1 min-w-0 items-center text-xs font-semibold text-muted-foreground",
              column.className
            )}
          >
            <span className="truncate">{column.label}</span>
          </div>
        ))}
        <div className="flex ml-auto shrink-0 pl-2">
          <ColumnsConfigs
            columns={columns}
            selected={selected}
            onToggle={(key) => setSelected((prev) => ({ ...prev, [key]: !prev[key] }))}
          />
        </div>
      </div>
      <div className="flex flex-col">
        {list.map((item, i) => (
          <div
            key={i}
            onClick={onItemClick ? () => onItemClick(item) : undefined}
            className={cn(
              "flex items-center border-b border-border px-3 py-2.5 text-sm text-foreground",
              onItemClick && "cursor-pointer hover:bg-muted/50"
            )}
          >
            {visibleColumns.map((column) => (
              <div
                key={column.key}
                className={cn(
                  "flex flex-1 min-w-0 items-center"
                )}
              >
                <span className="truncate">{column.render(item) || EMPTY}</span>
              </div>
            ))}
          </div>
        ))}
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
    <PopoverContent align="end" className="w-56 gap-0 p-1">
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
