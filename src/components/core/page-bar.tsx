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
    <div className="flex w-full flex-col gap-2 bg-background border-b px-3 shrink-0">
      <div
        className={cn(
          "grid grid-cols-6 items-center w-full h-9 gap-4",
          className
        )}
      >
        {/* Left side for title and add new button */}
        <div className="flex items-center gap-2 justify-start min-w-0 col-span-3 lg:col-span-2">
          {addNew && (
            isAddNewConfigs(addNew) ? (
              <Button
                size="sm"
                className="h-8 px-3 text-xs font-medium bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 rounded-md transition-colors cursor-pointer shrink-0"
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

        {/* Center area for search input, visible on larger screens */}
        <div className="hidden lg:flex w-full max-w-md relative col-span-2 items-center justify-end">
          {search && (
            <>
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder={search.placeholder || "Search..."}
                className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </>
          )}
        </div>

        {/* Right side for additional controls or actions */}
        <div className="flex items-center gap-2 md:gap-3 justify-end min-w-0 col-span-3 lg:col-span-2">
          {children}
          <Button
            variant={showMobileSearch ? "secondary" : "outline"}
            size="sm"
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            className={cn("md:hidden size-8 p-0 shrink-0", showMobileSearch && "border-primary")}
          >
            <Search className="size-4" />
          </Button>
        </div>
      </div>
      <div
        className={cn(
          "w-full relative transition-all duration-200 lg:hidden hidden md:block",
          showMobileSearch ? "block" : "hidden md:block"
        )}
      >
        <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full h-9 pl-9 pr-8 bg-background border rounded-md"
        />
      </div>
    </div>
  );
}
