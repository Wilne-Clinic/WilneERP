import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";

interface ITextInputProps extends React.ComponentProps<"input"> {
  icon?: React.ReactNode;
}

export const TextInput = ({ className, type, icon, ...props }: ITextInputProps) => (
  <div className="inline-flex items-center gap-2 w-full min-w-0 bg-transparent select-none">
    {icon && (
      <div className="flex shrink-0 items-center justify-center text-foreground/60 transition-colors duration-200 pb-0.5">
        {icon}
      </div>
    )}
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "min-w-0 bg-transparent outline-none transition-colors shadow-none border-0 border-b border-transparent rounded-none hover:border-muted-foreground/30 focus-visible:border-b-primary focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-muted-foreground/70 text-foreground",
        className
      )}
      {...props}
    />
  </div>
);
