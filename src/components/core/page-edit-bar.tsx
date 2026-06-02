"use client";

import { ChevronRight, Settings, Save, X } from "lucide-react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageEditBarProps {
  title: string;
  breadcrumbLabel?: string;
  breadcrumbHref?: string;
  onSave?: () => void | Promise<void>;
  onDiscard?: () => void;
  isSaving?: boolean;
  children?: ReactNode;
  className?: string;
}

export function PageEditBar({
  title,
  breadcrumbLabel,
  breadcrumbHref,
  onSave,
  onDiscard,
  isSaving = false,
  children,
  className,
}: PageEditBarProps) {
  const router = useRouter();

  const handleDiscard = () => {
    if (onDiscard) {
      onDiscard();
    } else if (breadcrumbHref) {
      router.push(breadcrumbHref);
    }
  };

  return (
    <div className={cn("flex flex-col border-b border-border bg-background shrink-0", className)}>
      {/* Row 1: 6-col grid — left | right */}
      <div className="grid h-10 w-full grid-cols-6 items-center gap-2 px-2 py-1.5">
        {/* Left zone: col 1-4 */}
        <div className="col-span-4 flex items-center gap-2 min-w-0">
          {/* Breadcrumb link */}
          {breadcrumbLabel && breadcrumbHref && (
            <>
              <button
                onClick={() => router.push(breadcrumbHref)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors truncate shrink-0"
              >
                {breadcrumbLabel}
              </button>
              <ChevronRight className="size-4 text-muted-foreground shrink-0" />
            </>
          )}

          {/* Record title */}
          <h1 className="text-sm font-semibold text-foreground truncate flex-1">
            {title}
          </h1>

          {/* Settings button */}
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 size-8"
            disabled={isSaving}
          >
            <Settings className="size-4" />
          </Button>

          {/* Save button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onSave}
            disabled={isSaving}
            className="shrink-0 size-8"
          >
            <Save className="size-4" />
          </Button>

          {/* Discard button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDiscard}
            disabled={isSaving}
            className="shrink-0 size-8"
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Right zone: col 5-6 */}
        {children && (
          <div className="col-span-2 flex items-center justify-end gap-1 overflow-x-auto min-w-0">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
