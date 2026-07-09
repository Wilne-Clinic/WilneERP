"use client";

import React from "react";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";

export interface IAddNewButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  label: string;
}

export const AddNewButton = ({
  label,
  className,
  ...props
}: IAddNewButtonProps) => {
  return (
    <Button
      size="sm"
      className={cn("min-w-12 shrink-0 h-8 px-2", className)}
      {...props}
    >
      {label}
    </Button>
  );
};
