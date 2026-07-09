import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IFormSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export const FormSection = ({ title, children, className }: IFormSectionProps) => (
  <section className={cn("space-y-4", className)}>
    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b border-border pb-2">
      {title}
    </h2>
    <div className="space-y-3">
      {children}
    </div>
  </section>
);
