"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface IAddNewConfigs {
  label: string;
  onClick: (() => void) | string;
}

export const isAddNewConfigs = (obj: any): obj is IAddNewConfigs => (
  obj &&
  typeof obj === "object" &&
  "label" in obj &&
  "onClick" in obj
);

export interface IAddNewButtonProps extends React.ComponentProps<typeof Button> {
  addNew?: IAddNewConfigs | ReactNode;
}

export const AddNewButton = ({ addNew, className, ...props }: IAddNewButtonProps) => {
  const router = useRouter();

  if (!addNew) return null;

  if (!isAddNewConfigs(addNew)) {
    return <>{addNew}</>;
  }

  const handleAddNew = () => {
    if (typeof addNew.onClick === "string") {
      router.push(addNew.onClick);
    } else {
      addNew.onClick();
    }
  };

  return (
    <Button
      size="sm"
      className={cn("min-w-12 shrink-0 h-8 px-2", className)}
      onClick={handleAddNew}
      {...props}
    >
      {addNew.label || "New"}
    </Button>
  );
};
