"use client";

import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { toCommon } from "@/lib/i18n/toCommon";

interface PageEditBarProps {
  title: string;
  subtitle: string;
  onBack: () => void;
  onSave: () => Promise<void>;
  onDiscard: () => void;
  isSaving: boolean;
  children?: ReactNode;
  className?: string;
}

export const PageEditBar = ({
  title,
  subtitle,
  onBack,
  onSave,
  onDiscard,
  isSaving = false,
  children,
  className,
}: PageEditBarProps) => {
  const c = toCommon();

  return (
    <div className={cn("flex w-full flex-col border-b border-border bg-background shrink-0 py-1.5 gap-1.5", className)}>
      <div className="grid w-full grid-cols-6 items-center gap-2 px-2">
        <div className="col-span-3 flex items-center gap-1.5 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 size-8"
            disabled={isSaving}
            onClick={onBack}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <div className="flex flex-col gap-0">
            <h1 className="text-sm font-semibold text-foreground truncate select-none">
              {title}
            </h1>
            <span className="text-xs text-muted-foreground select-none leading-tight">
              {subtitle}
            </span>
          </div>
        </div>

        <div className="col-span-3 flex items-center justify-end gap-1.5 min-w-0">
          {children}
          <div className="flex items-center gap-1">
            <Button
              variant="default"
              size="lg"
              disabled={isSaving}
              className="shrink-0 min-w-15 px-2"
              onClick={onSave}
            >
              {isSaving ? (
                <>
                  <Spinner data-icon="inline-start" />
                  {c.actions.processing()}
                </>
              ) : c.actions.save()}
            </Button>

            <Button
              variant="outline"
              size="lg"
              disabled={isSaving}
              className="shrink-0 min-w-15 px-2"
              onClick={onDiscard}
            >
              {c.actions.discard()}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
