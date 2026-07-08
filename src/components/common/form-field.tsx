import type { ReactNode } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";

interface IFormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  invalid?: boolean;
  children: ReactNode;
  className?: string;
}

export const FormField = ({ label, htmlFor, required, invalid, children, className }: IFormFieldProps) => (
  <Field className={cn("grid grid-cols-[140px_1fr] items-center gap-2", className)} data-invalid={invalid}>
    <FieldLabel htmlFor={htmlFor} className="text-sm font-medium text-foreground">
      <span>
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </span>
    </FieldLabel>
    <div className="min-w-0">
      {children}
    </div>
  </Field>
);
