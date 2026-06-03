import type { IModular } from "@/lib/core/modular";
import { ModularNavigations } from "./modular-navigations";
import { UserNavigation } from "./user-navigation";

interface IModularBarProps {
  modular: IModular;
}

export function ModularBar({ modular }: IModularBarProps) {
  return (
      <header className="flex h-10 w-full shrink-0 items-center justify-between gap-2 bg-background px-2">
      <ModularNavigations modular={modular} />
      <UserNavigation />
    </header>
  );
}
