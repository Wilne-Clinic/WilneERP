import { FolderOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  onNew?: () => void;
  newLabel?: string;
  className?: string;
}

export function EmptyState({
  title,
  subtitle,
  onNew,
  newLabel = "New",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-3 py-16",
        className
      )}
    >
      <div className="rounded-lg border border-border bg-muted/40 p-3">
        <FolderOpen className="size-8 text-muted-foreground" />
      </div>
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {subtitle && (
          <p className="max-w-xs text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {onNew && (
        <Button size="sm" onClick={onNew} className="mt-1 gap-1.5">
          <Plus className="size-4" />
          {newLabel}
        </Button>
      )}
    </div>
  );
}
