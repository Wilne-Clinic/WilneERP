import type { ReactNode } from "react";
import type { IModularNavigation } from "@/lib/core/navigation";
import { AppBar } from "./app-bar";
import { ModuleNavBar } from "./module-nav-bar";

interface MasterLayoutProps {
  /** The active module's navigation definition (drives the app bar title and module menu). */
  navigation: IModularNavigation;
  children: ReactNode;
}

/**
 * Shared Odoo-style application shell reused by every module.
 *
 * Structure: a global AppBar (All Apps launcher + brand + module title + utility
 * cluster) over a module-scoped ModuleNavBar, with the module's page content
 * rendered in the main region.
 */
export function MasterLayout({ navigation, children }: MasterLayoutProps) {
  return (
    <div className="flex min-h-full flex-col">
      <AppBar moduleKey={navigation.key} />
      <ModuleNavBar navigation={navigation} />
      <main className="flex-1 bg-muted/30">{children}</main>
    </div>
  );
}
