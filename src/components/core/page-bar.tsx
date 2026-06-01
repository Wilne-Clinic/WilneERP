"use client";

import { ReactNode, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IAddNewConfigs {
  label: string;
  onClick: () => void;
}

function isAddNewConfigs(obj: any): obj is IAddNewConfigs {
  return (
    obj &&
    typeof obj === "object" &&
    "label" in obj &&
    "onClick" in obj
  );
}

interface PageBarProps {
  title: string;
  addNew?: IAddNewConfigs | ReactNode;
  search?: {
    placeholder?: string;
    onSearch: (query: string) => void;
  };
  children?: ReactNode;
  className?: string;
}

export function PageBar({
  title,
  className,
  addNew,
  search,
  children,
}: PageBarProps) {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  
  return (
    <div className={cn("flex flex-col border-b border-border bg-background shrink-0", className)}>
      {/* Row 1: Left | Center (lg+) | Right */}
      <div className="flex h-10 items-center justify-between gap-2 px-2">
        {/* Left: title + add new button */}
        <div className="flex items-center gap-2 min-w-0">
          {addNew && (
            isAddNewConfigs(addNew) ? (
              <Button
                size="sm"
                className="h-8 px-3 text-xs font-medium shrink-0"
                onClick={addNew.onClick}
              >
                {addNew.label || "New"}
              </Button>
            ) : (
              addNew
            ))}
          <h1 className="text-sm font-semibold text-foreground truncate select-none">
            {title}
          </h1>
        </div>

        {/* Center: search (visible on lg+ only) */}
        {search && (
          <div className="hidden lg:flex flex-1 max-w-md relative items-center">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder={search.placeholder || "Search..."}
              onChange={(e) => search.onSearch(e.target.value)}
              className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        )}

        {/* Right: children + search toggle */}
        <div className="flex items-center gap-1 overflow-x-auto flex-nowrap shrink-0">
          {children}
          {search && (
            <Button
              variant={showMobileSearch ? "secondary" : "outline"}
              size="icon"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="lg:hidden size-8 shrink-0"
            >
              <Search className="size-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Row 2: Search (md to lg, full width) */}
      {search && (
        <div className="hidden md:flex lg:hidden h-10 items-center gap-2 px-2">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <Input
            type="search"
            placeholder={search.placeholder || "Search..."}
            onChange={(e) => search.onSearch(e.target.value)}
            className="h-7 flex-1 rounded-md border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      )}

      {/* Row 2: Search (mobile, shown on toggle) */}
      {search && showMobileSearch && (
        <div className="flex md:hidden h-10 items-center gap-2 px-2">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <Input
            type="search"
            placeholder={search.placeholder || "Search..."}
            onChange={(e) => search.onSearch(e.target.value)}
            className="h-7 flex-1 rounded-md border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      )}
    </div>
  );
}

