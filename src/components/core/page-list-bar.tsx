"use client";

import { ReactNode, useState } from "react";
import { Search } from "lucide-react";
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

const SearchBox = ({
  placeholder = "Search...",
  showIcon = true,
  onChange,
}: {
  placeholder?: string;
  showIcon?: boolean;
  onChange: (value: string) => void;
}) => (
  <div className="relative w-full h-7.5 flex items-center">
    {showIcon && (
      <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
    )}
    <Input
      type="search"
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "h-7.5 w-full rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring",
        showIcon ? "pl-8 pr-3" : "px-3"
      )}
    />
  </div>
);

interface PageListBarProps {
  title: string;
  addNew?: IAddNewConfigs | ReactNode;
  search?: {
    placeholder?: string;
    onSearch: (query: string) => void;
  };
  children?: ReactNode;
  className?: string;
}

export function PageListBar({
  title,
  className,
  addNew,
  search,
  children,
}: PageListBarProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    search?.onSearch(query);
  };

  return (
    <div className={cn("flex w-full flex-col border-b border-border bg-background shrink-0", className)}>
      {/* Row 1: Main bar with title, add button, and actions */}
      <div className="grid h-10 lg:h-11 w-full grid-cols-6 items-center gap-2 px-2 py-1.5">

        <div className="col-span-3 lg:col-span-2 flex items-center justify-start gap-2 min-w-0">
          {addNew && (
            isAddNewConfigs(addNew) ? (
              <Button
                size="sm"
                className="shrink-0 h-7.5 px-2"
                onClick={addNew.onClick}
              >
                {addNew.label || "New"}
              </Button>
            ) : (
              addNew
            )
          )}
          <h1 className="text-sm font-semibold text-foreground truncate select-none">
            {title}
          </h1>
        </div>

        {search && (
          <div className="col-span-2 hidden lg:flex">
            <SearchBox
              placeholder={search.placeholder}
              onChange={handleSearch}
              showIcon
            />
          </div>
        )}

        <div className="col-span-3 lg:col-span-2 flex items-center justify-end gap-1 min-w-0">
          {children}
          {search && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSearch(!showSearch)}
              className="md:hidden shrink-0 size-7 p-0"
            >
              <Search className="size-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Row 2: Search visible on md+ (tablet always-on; small screen via toggle) */}
      {search && (
        <>
          {/* md to lg: always visible */}
          <div className="hidden md:flex lg:hidden w-full px-2 py-1.5">
            <SearchBox
              placeholder={search.placeholder}
              onChange={handleSearch}
              showIcon
            />
          </div>

          {/* small screen: toggle-controlled */}
          {showSearch && (
            <div className="flex md:hidden w-full px-2 py-1.5">
              <SearchBox
                placeholder={search.placeholder}
                onChange={handleSearch}
                showIcon
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
