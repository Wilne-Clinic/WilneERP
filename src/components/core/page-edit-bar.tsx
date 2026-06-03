"use client";

import { ChevronLeft, Settings, Save, X } from "lucide-react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageEditBarProps {
  title: string;
  onBack: () => void;
  onSave?: () => void | Promise<void>;
  onDiscard?: () => void;
  isSaving?: boolean;
  children?: ReactNode;
  className?: string;
}

export function PageEditBar({
  title,
  onBack,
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
    <div className={cn("flex w-full flex-col border-b border-border bg-background shrink-0 py-1.5 gap-1.5", className)}>
      <div className="grid w-full grid-cols-6 items-center gap-2 px-2">
        <div className="col-span-3 flex items-center gap-1.5 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 size-8"
            disabled={isSaving}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <div className="flex flex-col gap-0">
            <h1 className="text-sm font-semibold text-foreground truncate select-none">
              {title}
            </h1>
            <span className="text-xs text-muted-foreground select-none leading-tight">
              New
            </span>
          </div>
        </div>

        <div className="col-span-3 flex items-center justify-end gap-2 min-w-0">
          {children}
          
          {/* Save button - primary variant with text */}
          <Button
            onClick={onSave}
            disabled={isSaving}
            className="shrink-0"
          >
            {isSaving ? "Saving..." : "Save"}
          </Button>

          {/* Discard button - secondary variant */}
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDiscard}
            disabled={isSaving}
            className="shrink-0"
          >
            Discard
          </Button>
        </div>
      </div>
    </div>
  );
}
