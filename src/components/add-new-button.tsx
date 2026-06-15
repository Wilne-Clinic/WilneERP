"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { BaseUIEvent } from "@base-ui/react";
import { Button } from "@/components/ui/button";
import { toCommon } from "@/lib/i18n/toCommon";
import { cn } from "@/lib/utils";

export interface IAddNewButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  href: string;
  label?: string;
}

export const AddNewButton = ({
  label,
  href,
  className,
  onClick,
  ...props
}: IAddNewButtonProps) => {
  const c = toCommon();
  const router = useRouter();

  const handleNavigation = (e: BaseUIEvent<React.MouseEvent<HTMLButtonElement, MouseEvent>>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    router.push(href);
  };

  return (
    <Button
      size="sm"
      className={cn("min-w-12 shrink-0 h-8 px-2", className)}
      onClick={handleNavigation}
      {...props}
    >
      {label || c.actions.new()}
    </Button>
  );
};
