"use client";

import React from "react";
import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";

export type IBackButtonProps = React.ComponentPropsWithoutRef<typeof Button>;

export const CoreBackButton = ({
  variant = "ghost",
  size = "icon",
  className,
  children,
  ...props
}: IBackButtonProps) => {
  return (
    <Button
      variant={variant}
      size={size}
      className={cn("shrink-0 size-8", className)}
      {...props}
    >
      {children ?? (<ChevronLeftIcon className="size-4" />)}
    </Button>
  );
};
