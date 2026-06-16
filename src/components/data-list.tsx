"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface IDataListColumn<T> {
  key: string;
  label: string;
  render: (item: T) => ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
}

interface IDataListProps<T> {
  list: T[];
  columns: IDataListColumn<T>[];
  onItemClick?: (item: T) => void;
  className?: string;
}

export function DataList<T>({
  list,
  columns,
  onItemClick,
  className,
}: IDataListProps<T>) {
  console.log(list);

  return (
    <div className={className}>
      <div className="flex items-center border-b border-border px-3 py-2 bg-muted">
        {columns.map((column) => (
          <div
            key={column.key}
            className={cn(
              "flex flex-1 min-w-0 items-center text-xs font-semibold text-muted-foreground",
              column.className
            )}
          >
            <span className="truncate">{column.label}</span>
          </div>
        ))

        }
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
            {columns.map((column) => (
              <div
                key={column.key}
                className={cn(
                  "flex min-w-0 items-center"
                )}
              >
                <span className="truncate">{column.render(item)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}