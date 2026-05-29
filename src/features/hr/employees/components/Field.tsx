import * as React from "react";

import { Label } from "@/components/ui/label";

export interface FieldProps {
  /** Must match the `id` of the control rendered as children. */
  id: string;
  label: string;
  /** Marks the field as optional with a subtle suffix. */
  optional?: boolean;
  /** Helper text shown beneath the control. */
  hint?: string;
  /** Validation message; when present the field is shown in an error state. */
  error?: string;
  children: React.ReactNode;
}

/** Reusable labeled form field with optional hint and error messaging. */
export function Field({ id, label, optional, hint, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>
        {label}
        {optional && (
          <span className="text-xs font-normal text-muted-foreground">· Optional</span>
        )}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}
