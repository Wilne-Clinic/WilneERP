// src/components/common/empty-state.tsx

"use client";

import { FolderOpenIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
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
  <Empty className={cn("h-full border-none pb-24", className)}>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <FolderOpenIcon />
      </EmptyMedia>
      <EmptyTitle>{title}</EmptyTitle>
      {subtitle && <EmptyDescription>{subtitle}</EmptyDescription>}
    </EmptyHeader>
    {onNew && (
      <EmptyContent>
        <Button size="default" className="flex items-center h-8 gap-1.5 pl-1.5 pr-3" onClick={onNew}>
          <PlusIcon className="size-4" />
          {newLabel}
        </Button>
      </EmptyContent>
    )}
  </Empty>
);
