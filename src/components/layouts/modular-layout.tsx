import type { ReactNode } from "react";
import type { IModular } from "@/lib/core/modular";
import { ModularBar } from "@/components/core/modular-bar";

interface IModularLayoutProps {
  modular: IModular;
  children: ReactNode;
}

export function ModularLayout({ modular, children }: IModularLayoutProps) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <ModularBar modular={modular} />
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}
