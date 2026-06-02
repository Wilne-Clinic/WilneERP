import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface FormSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function FormSection({ title, children, className }: FormSectionProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b border-border pb-2">
        {title}
      </h2>
      <div className="space-y-3">
        {children}
      </div>
    </section>
  );
}
