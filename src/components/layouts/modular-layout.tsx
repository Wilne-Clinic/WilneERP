import type { ReactNode } from "react";
import type { IModular } from "@/lib/core/modular";
import { ModularBar } from "@/components/core/modular-bar";

interface IModularLayoutProps {
  modular: IModular;
  children: ReactNode;
}

export function ModularLayout({ modular, children }: IModularLayoutProps) {
  return (
    <div className="flex min-h-full flex-col">
      <ModularBar modular={modular} />
      <main className="flex-1 bg-muted/30">{children}</main>
    </div>
  );
}
