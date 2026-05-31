import type { ReactNode } from "react";
import { HRModular } from "@/features/hr/modular";
import { ModularLayout } from "@/components/layouts/modular-layout";

export default function HRLayout({ children }: { children: ReactNode }) {
  return <ModularLayout modular={HRModular}>{children}</ModularLayout>;
}
