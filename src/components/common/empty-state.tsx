import { FolderOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IEmptyStateProps {
  title: string;
  subtitle?: string;
  onNew?: () => void;
  newLabel?: string;
  className?: string;
}

export const EmptyState = ({
  title,
  subtitle,
  onNew,
  newLabel = "New",
  className,
}: IEmptyStateProps) => (
  <div
    className={cn(
      "flex h-full w-full flex-col items-center justify-center gap-3 pb-24",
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
      <Button
        size="sm"
        className="mt-1.5 h-8 gap-1.5 px-2.5"
        onClick={onNew}
      >
        <Plus className="size-4" />
        {newLabel}
      </Button>
    )}
  </div>
);
