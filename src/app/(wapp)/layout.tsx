"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HouseIcon,
  UsersIcon,
  CalendarIcon,
  PackageIcon,
  ChartBarIcon,
  GearIcon,
  UserCircleIcon,
  CurrencyDollarIcon,
  FirstAidKitIcon,
  ListIcon,
  XIcon,
} from "@phosphor-icons/react";

const navItems = [
  { label: "Dashboard", icon: HouseIcon, href: "/", active: true },
  { label: "Patients", icon: UsersIcon, href: "/patients" },
  { label: "Appointments", icon: CalendarIcon, href: "/appointments" },
  { label: "Staff", icon: UserCircleIcon, href: "/hr" },
  { label: "Inventory", icon: PackageIcon, href: "/inventory" },
  { label: "Billing", icon: CurrencyDollarIcon, href: "/billing" },
  { label: "Reports", icon: ChartBarIcon, href: "/reports" },
  { label: "Settings", icon: GearIcon, href: "/settings" },
];

export default function WappLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background">

      {/* Overlay for mobile when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - icon only on desktop, expands on hover or mobile menu open */}
      <aside
        className={`
          fixed md:relative z-50 h-full bg-sidebar border-r border-sidebar-border flex flex-col shrink-0
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? "w-64 translate-x-0" : "w-20 -translate-x-full md:translate-x-0"}
          md:hover:w-64 group
        `}
        onMouseEnter={() => !sidebarOpen && window.innerWidth >= 768 && setSidebarOpen(false)}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-sidebar-border">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <FirstAidKitIcon className="w-5 h-5 text-primary-foreground" weight="fill" />
          </div>
          <div className={`overflow-hidden transition-all duration-300 ${sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:group-hover:opacity-100 md:group-hover:w-auto"}`}>
            <span className="font-heading font-semibold text-sidebar-foreground whitespace-nowrap">Wilne</span>
            <span className="text-xs text-sidebar-foreground/60 block -mt-0.5 whitespace-nowrap">Clinic ERP</span>
          </div>
          {/* Close button - mobile only */}
          <button
            className="ml-auto md:hidden w-8 h-8 rounded-md hover:bg-sidebar-accent/50 flex items-center justify-center"
            onClick={() => setSidebarOpen(false)}
          >
            <XIcon className="w-5 h-5 text-sidebar-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              title={item.label}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${
                item.active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <item.icon className="w-6 h-6 shrink-0" weight={item.active ? "fill" : "regular"} />
              <span className={`text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:group-hover:opacity-100 md:group-hover:w-auto"}`}>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sidebar-accent/50 cursor-pointer transition-colors">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
            </div>
            <div className={`overflow-hidden transition-all duration-300 ${sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:group-hover:opacity-100 md:group-hover:w-auto"}`}>
              <p className="text-sm font-medium text-sidebar-foreground truncate whitespace-nowrap">Dr. Panitte</p>
              <p className="text-xs text-sidebar-foreground/60 truncate whitespace-nowrap">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Mobile Header with hamburger */}
        <header className="md:hidden h-14 bg-card border-b border-border flex items-center justify-between px-4 shrink-0">
          <button
            className="w-10 h-10 rounded-md hover:bg-muted flex items-center justify-center transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <ListIcon className="w-6 h-6 text-foreground" />
          </button>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <FirstAidKitIcon className="w-4 h-4 text-primary-foreground" weight="fill" />
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer">
            <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>

      </div>

    </div>
  );
}
