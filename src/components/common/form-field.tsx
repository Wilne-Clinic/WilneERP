import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, htmlFor, required, children, className }: FormFieldProps) {
  return (
    <div className={cn("grid grid-cols-[140px_1fr] items-center gap-2", className)}>
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-foreground"
      >
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      <div className="min-w-0">
        {children}
      </div>
    </div>
  );
}
