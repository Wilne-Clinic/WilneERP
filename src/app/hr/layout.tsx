import type { ReactNode } from "react";
import { HRModular } from "@/features/hr/modular";
import { ModularLayout } from "@/components/layouts/modular-layout";

const HRLayout = ({ children }: { children: ReactNode }) => {
  return <ModularLayout modular={HRModular}>{children}</ModularLayout>;
};

export default HRLayout;
