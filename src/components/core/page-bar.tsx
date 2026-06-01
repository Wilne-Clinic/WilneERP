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

/** Internal SearchBox component — used in both row 1 (lg+) and row 2 (md+/sm) */
function SearchBox({
  placeholder,
  onChange,
  showIcon = true,
}: {
  placeholder?: string;
  onChange: (value: string) => void;
  showIcon?: boolean;
}) {
  return (
    <div className="relative w-full h-7 grid grid-cols-1 items-center">
      {showIcon && (
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
      )}
      <Input
        type="search"
        placeholder={placeholder || "Search..."}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-7 w-full rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring",
          showIcon ? "pl-8 pr-3" : "px-3"
        )}
      />
    </div>
  );
}

export function PageBar({
  title,
  className,
  addNew,
  search,
  children,
}: PageBarProps) {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    search?.onSearch(query);
  };

  return (
    <div className={cn("flex w-full flex-col border-b border-border bg-background shrink-0", className)}>
      {/* Row 1: 6-col grid — left (2) | center (2, lg+ only) | right (2) */}
      <div className="grid h-10 w-full grid-cols-6 items-center gap-2 px-2 py-1.5">
        {/* Left zone: col 1-2 */}
        <div className="col-span-2 flex items-center gap-2 min-w-0">
          {addNew && (
            isAddNewConfigs(addNew) ? (
              <Button
                size="sm"
                className="shrink-0"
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

        {/* Center zone: col 3-4, visible lg+ only */}
        {search && (
          <div className="col-span-2 hidden lg:grid">
            <SearchBox
              placeholder={search.placeholder}
              onChange={handleSearch}
              showIcon
            />
          </div>
        )}

        {/* Right zone: col 5-6, justify-self-end pushes to right edge */}
        <div className="col-span-2 flex items-center justify-end gap-1 overflow-x-auto min-w-0">
          {children}
          {search && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="md:hidden shrink-0 size-8"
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
          <div className="hidden md:grid lg:hidden h-10 w-full grid-cols-1 px-2 py-1.5">
            <SearchBox
              placeholder={search.placeholder}
              onChange={handleSearch}
              showIcon
            />
          </div>

          {/* small screen: toggle-controlled */}
          {showMobileSearch && (
            <div className="md:hidden h-10 w-full grid grid-cols-1 px-2 py-1.5">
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
