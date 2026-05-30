"use client";

import {
  FolderUserIcon,
  CalculatorIcon,
  PackageIcon,
  ShoppingCartIcon,
  ChartLineUpIcon,
  GearSixIcon,
  StethoscopeIcon,
  CalendarCheckIcon,
  type Icon,
} from "@phosphor-icons/react";
import Link from "next/link";

interface LauncherApp {
  label: string;
  icon: Icon;
  href: string;
  /** Tailwind classes for the icon tile surface + glyph color */
  tint: string;
  available?: boolean;
}

const APPS: LauncherApp[] = [
  { label: "Employees", icon: FolderUserIcon, href: "/hr/employees", tint: "bg-primary/10 text-primary", available: true },
  { label: "Appointments", icon: CalendarCheckIcon, href: "#", tint: "bg-sky-500/10 text-sky-600" },
  { label: "Clinical", icon: StethoscopeIcon, href: "#", tint: "bg-emerald-500/10 text-emerald-600" },
  { label: "Inventory", icon: PackageIcon, href: "#", tint: "bg-amber-500/10 text-amber-600" },
  { label: "Sales", icon: ShoppingCartIcon, href: "#", tint: "bg-rose-500/10 text-rose-600" },
  { label: "Accounting", icon: CalculatorIcon, href: "#", tint: "bg-indigo-500/10 text-indigo-600" },
  { label: "Reporting", icon: ChartLineUpIcon, href: "#", tint: "bg-teal-500/10 text-teal-600" },
  { label: "Settings", icon: GearSixIcon, href: "#", tint: "bg-muted text-muted-foreground" },
];

export default function LauncherMockPage() {
  return (
    <div className="min-h-svh bg-gradient-to-br from-muted/60 via-background to-background">
      {/* Top utility bar (master-layout header in the real shell) */}
      <header className="flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur">
        <Link href="/" className="flex items-center gap-2" aria-label="Back to home">
          <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground">
            <FolderUserIcon weight="fill" className="size-5" />
          </span>
          <span className="text-sm font-semibold tracking-tight">WilneERP</span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-700">
            Demo workspace
          </span>
          <span className="grid size-8 place-items-center rounded-md bg-primary/90 text-sm font-semibold text-primary-foreground">
            W
          </span>
        </div>
      </header>

      {/* Launcher grid */}
      <main className="mx-auto w-full max-w-4xl px-6 py-16">
        <div className="mb-10 text-center">
          <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            Choose an app
          </h1>
          <p className="mt-2 text-pretty text-sm text-muted-foreground">
            Select a module to get started. This is your workspace home.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {APPS.map((app) => {
            const AppIcon = app.icon;
            const tile = (
              <div
                className={`group flex flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center transition-all ${
                  app.available
                    ? "cursor-pointer hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                    : "opacity-60"
                }`}
              >
                <span className={`grid size-14 place-items-center rounded-2xl ${app.tint}`}>
                  <AppIcon weight="duotone" className="size-7" />
                </span>
                <span className="text-sm font-medium">{app.label}</span>
                {!app.available && (
                  <span className="text-[11px] text-muted-foreground">Coming soon</span>
                )}
              </div>
            );
            return app.available ? (
              <Link key={app.label} href={app.href}>
                {tile}
              </Link>
            ) : (
              <div key={app.label}>{tile}</div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
