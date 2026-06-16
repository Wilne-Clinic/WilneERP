"use client";

import React from "react";
import { ChevronLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { BaseUIEvent } from "@base-ui/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface IBackButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  href?: string;
}

export const CoreBackButton = ({
  variant = "ghost",
  size = "icon",
  href,
  className,
  onClick,
  children,
  ...props
}: IBackButtonProps) => {
  const router = useRouter();

  const handleNavigation = (e: BaseUIEvent<React.MouseEvent<HTMLButtonElement, MouseEvent>>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("shrink-0 size-8", className)}
      onClick={handleNavigation}
      {...props}
    >
      {children ?? (<ChevronLeftIcon className="size-4" />)}
    </Button>
  );
};
