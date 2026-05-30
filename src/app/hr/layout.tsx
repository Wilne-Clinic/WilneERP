import type { ReactNode } from "react";
import { MasterLayout } from "@/components/layouts/master-layout";
import { HRNavigation } from "@/features/hr/navigation";

export default function HRLayout({ children }: { children: ReactNode }) {
  return <MasterLayout navigation={HRNavigation}>{children}</MasterLayout>;
}
