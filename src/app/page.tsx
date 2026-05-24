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
  BellIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  FirstAidKitIcon,
  CaretRightIcon,
  ListIcon,
  XIcon,
} from "@phosphor-icons/react";

const navItems = [
  { label: "Dashboard", icon: HouseIcon, href: "/", active: true },
  { label: "Patients", icon: UsersIcon, href: "/patients" },
  { label: "Appointments", icon: CalendarIcon, href: "/appointments" },
  { label: "Staff", icon: UserCircleIcon, href: "/hr/employees" },
  { label: "Inventory", icon: PackageIcon, href: "/inventory" },
  { label: "Billing", icon: CurrencyDollarIcon, href: "/billing" },
  { label: "Reports", icon: ChartBarIcon, href: "/reports" },
  { label: "Settings", icon: GearIcon, href: "/settings" },
];

const quickStats = [
  { label: "Today's Appointments", value: "24", change: "+3 from yesterday" },
  { label: "Active Patients", value: "1,247", change: "+12 this week" },
  { label: "Staff On Duty", value: "18", change: "2 on leave" },
  { label: "Pending Bills", value: "32", change: "THB 145,000" },
];

const recentAppointments = [
  { patient: "Somchai K.", time: "09:00", service: "General Checkup", status: "In Progress" },
  { patient: "Napat W.", time: "09:30", service: "Dental Cleaning", status: "Waiting" },
  { patient: "Pim S.", time: "10:00", service: "Blood Test", status: "Scheduled" },
  { patient: "Tanawat R.", time: "10:30", service: "Follow-up", status: "Scheduled" },
];

// Show only 5 nav items in the bottom bar on mobile
const mobileNavItems = navItems.slice(0, 5);

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background">

      {/* Sidebar - expandable on hover (desktop) and toggleable on mobile */}
      {/* Group allows parent hover to affect children */}
      <aside className="group fixed md:relative z-40 md:z-auto">
        {/* Full expanded sidebar - hidden by default, shown on hover/mobile */}
        <div className="fixed md:absolute left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transform transition-transform duration-300 ease-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} md:opacity-0 md:group-hover:opacity-100 md:pointer-events-none md:group-hover:pointer-events-auto">
          {/* Logo */}
          <div className="h-16 flex items-center gap-3 px-5 border-b border-sidebar-border">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <FirstAidKitIcon className="w-5 h-5 text-primary-foreground" weight="fill" />
            </div>
            <div>
              <span className="font-heading font-semibold text-sidebar-foreground">Wilne</span>
              <span className="text-xs text-sidebar-foreground/60 block -mt-0.5">Clinic ERP</span>
            </div>
          </div>

          {/* Navigation with labels */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <item.icon className="w-5 h-5 shrink-0" weight={item.active ? "fill" : "regular"} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="p-3 border-t border-sidebar-border">
            <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sidebar-accent/50 cursor-pointer transition-colors">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">Dr. Panitte</p>
                <p className="text-xs text-sidebar-foreground/60 truncate">Administrator</p>
              </div>
              <CaretRightIcon className="w-4 h-4 text-sidebar-foreground/40 shrink-0" />
            </div>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md transition-colors"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Icon-only sidebar - always visible on desktop */}
        <div className="hidden md:flex w-20 bg-sidebar border-r border-sidebar-border flex-col items-center shrink-0">
          {/* Logo */}
          <div className="h-16 flex items-center justify-center border-b border-sidebar-border w-full">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <FirstAidKitIcon className="w-5 h-5 text-primary-foreground" weight="fill" />
            </div>
          </div>

          {/* Navigation icons */}
          <nav className="flex-1 py-4 flex flex-col items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                title={item.label}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  item.active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <item.icon className="w-6 h-6" weight={item.active ? "fill" : "regular"} />
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="p-3 border-t border-sidebar-border w-full flex justify-center">
            <div
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-sidebar-accent/50 cursor-pointer transition-colors"
              title="Dr. Panitte"
            >
              <UserCircleIcon className="w-6 h-6 text-primary" weight="fill" />
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay - mobile only */}
      {isSidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-3">
            {/* Hamburger menu - mobile only */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden w-9 h-9 rounded-md hover:bg-muted flex items-center justify-center transition-colors"
              aria-label="Toggle menu"
            >
              <ListIcon className="w-6 h-6 text-foreground" />
            </button>
            {/* Logo visible on mobile only */}
            <div className="flex md:hidden w-8 h-8 rounded-lg bg-primary items-center justify-center">
              <FirstAidKitIcon className="w-4 h-4 text-primary-foreground" weight="fill" />
            </div>
            <h1 className="font-heading text-lg md:text-xl font-semibold text-foreground">Dashboard</h1>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            {/* Search - hidden on mobile */}
            <div className="relative hidden md:block">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-64 h-9 pl-9 pr-4 rounded-md bg-muted/50 border border-input text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
            {/* Search icon only on mobile */}
            <button className="md:hidden w-9 h-9 rounded-md hover:bg-muted flex items-center justify-center transition-colors">
              <MagnifyingGlassIcon className="w-5 h-5 text-muted-foreground" />
            </button>
            {/* Notifications */}
            <button className="relative w-9 h-9 rounded-md hover:bg-muted flex items-center justify-center transition-colors">
              <BellIcon className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
            </button>
            {/* Time - hidden on mobile */}
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <ClockIcon className="w-4 h-4" />
              <span>09:45 AM</span>
            </div>
            {/* Avatar on mobile */}
            <div className="flex md:hidden w-8 h-8 rounded-full bg-primary/10 items-center justify-center cursor-pointer">
              <UserCircleIcon className="w-5 h-5 text-primary" weight="fill" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6 bg-muted/30 pb-24 md:pb-6">

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
            {quickStats.map((stat) => (
              <div key={stat.label} className="bg-card rounded-lg border border-border p-4 md:p-5">
                <p className="text-xs md:text-sm text-muted-foreground mb-1 leading-relaxed">{stat.label}</p>
                <p className="text-xl md:text-2xl font-heading font-semibold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

            {/* Today's Appointments */}
            <div className="md:col-span-2 bg-card rounded-lg border border-border">
              <div className="flex items-center justify-between px-4 md:px-5 py-4 border-b border-border">
                <h2 className="font-heading font-semibold text-foreground">Today&apos;s Appointments</h2>
                <Link href="/appointments" className="text-sm text-primary hover:underline">
                  View all
                </Link>
              </div>
              <div className="divide-y divide-border">
                {recentAppointments.map((apt, i) => (
                  <div key={i} className="flex items-center justify-between px-4 md:px-5 py-3 md:py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <UserCircleIcon className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{apt.patient}</p>
                        <p className="text-xs text-muted-foreground">{apt.service}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-foreground">{apt.time}</p>
                      <span
                        className={`inline-flex text-xs px-2 py-0.5 rounded-full ${
                          apt.status === "In Progress"
                            ? "bg-primary/10 text-primary"
                            : apt.status === "Waiting"
                            ? "bg-yellow-500/10 text-yellow-600"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-lg border border-border">
              <div className="px-4 md:px-5 py-4 border-b border-border">
                <h2 className="font-heading font-semibold text-foreground">Quick Actions</h2>
              </div>
              <div className="p-4 grid grid-cols-2 md:grid-cols-1 gap-2">
                <button className="flex items-center gap-3 px-4 py-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                  <CalendarIcon className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">New Appointment</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 rounded-md bg-muted hover:bg-muted/80 text-foreground transition-colors">
                  <UsersIcon className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">Register Patient</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 rounded-md bg-muted hover:bg-muted/80 text-foreground transition-colors">
                  <UserCircleIcon className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">Add Staff</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 rounded-md bg-muted hover:bg-muted/80 text-foreground transition-colors">
                  <CurrencyDollarIcon className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">Create Invoice</span>
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Bottom Navigation - mobile only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-sidebar border-t border-sidebar-border flex items-center justify-around px-2 py-2 z-50">
        {mobileNavItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
              item.active
                ? "text-primary"
                : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
            }`}
          >
            <item.icon className="w-6 h-6" weight={item.active ? "fill" : "regular"} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

    </div>
  );
}
