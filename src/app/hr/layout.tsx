import type { ReactNode } from "react";
import { AppLayout } from "@/components/layouts/app-layout";
import { HRNavigation } from "@/features/hr/navigation";

export default function HRLayout({ children }: { children: ReactNode }) {
  return <AppLayout navigation={HRNavigation}>{children}</AppLayout>;
}
