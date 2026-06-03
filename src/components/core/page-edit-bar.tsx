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
          <div>
            <h1 className="text-sm font-semibold text-foreground truncate select-none">
              {title}
            </h1>
            <span className="text-xs text-muted-foreground select-none">
              New
            </span>
          </div>
        </div>

        <div className="col-span-3 flex items-center justify-end gap-1 min-w-0">
          {children}
          <Button
            variant="ghost"
            size="sm"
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
      </div>
    </div>
  );
}
