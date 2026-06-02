import { cn } from "@/lib/utils";

export const PageContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex-1 w-full min-h-0 min-w-0 overflow-auto bg-background p-4", className)}>
    {children}
  </div>
);
