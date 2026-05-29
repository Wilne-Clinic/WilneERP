"use client";

import {
  SquaresFourIcon,
  UsersIcon,
  ChartBarIcon,
  GearIcon,
  TargetIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SidebarSimpleIcon,
  HeartIcon,
  CaretDownIcon,
  WarningIcon,
  CurrencyDollarIcon,
  PercentIcon,
  ActivityIcon,
  ClockIcon,
  TrendUpIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";

const railItems = [
  { icon: TargetIcon, active: true, label: "Workspace" },
  { icon: SquaresFourIcon, active: false, label: "Overview" },
  { icon: UsersIcon, active: false, label: "Accounts" },
  { icon: ChartBarIcon, active: false, label: "Analytics" },
  { icon: GearIcon, active: false, label: "Settings" },
];

const accounts = [
  { name: "CloudScale Inc", industry: "SaaS", arr: "$520K", activity: "5d ago", health: 35, color: "bg-amber-500", dot: "bg-amber-500", risk: true },
  { name: "Acme Corporation", industry: "Technology", arr: "$450K", activity: "2h ago", health: 82, color: "bg-emerald-500", dot: "bg-emerald-500" },
  { name: "Quantum Labs", industry: "Research", arr: "$340K", activity: "12h ago", health: 78, color: "bg-emerald-500", dot: "bg-emerald-500" },
  { name: "TechFlow Systems", industry: "Finance", arr: "$280K", activity: "Yesterday", health: 70, color: "bg-emerald-500", dot: "bg-emerald-500" },
  { name: "DataPrime Analytics", industry: "Healthcare", arr: "$180K", activity: "6h ago", health: 64, color: "bg-emerald-500", dot: "bg-emerald-500" },
  { name: "Swift Logistics", industry: "Logistics", arr: "$125K", activity: "3d ago", health: 48, color: "bg-muted-foreground", dot: "bg-muted-foreground" },
  { name: "Nexus Retail", industry: "Retail", arr: "$95K", activity: "May 15", health: 28, color: "bg-red-500", dot: "bg-red-500", risk: true },
  { name: "Elevate Marketing", industry: "Marketing", arr: "$75K", activity: "1h ago", health: 60, color: "bg-emerald-500", dot: "bg-emerald-500" },
];

const kpis = [
  { label: "Total Book of Business", value: "$2.06M", delta: "+8.2%", deltaNote: "vs last month", positive: true, icon: CurrencyDollarIcon },
  { label: "Net Retention Rate", value: "110%", delta: "+3.5%", deltaNote: "vs last month", positive: true, icon: PercentIcon },
  { label: "Avg Health Score", value: "72/100", delta: "+2.1", deltaNote: "vs last month", positive: true, icon: ActivityIcon },
  { label: "Active Accounts", value: "8", delta: "0", deltaNote: "vs last month", positive: null, icon: UsersIcon },
];

const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];

const atRisk = [
  { name: "CloudScale Inc", activity: "Last activity: 5d ago", score: 45 },
  { name: "Nexus Retail", activity: "Last activity: May 15", score: 28 },
];

const recentActivity = [
  { name: "Elevate Marketing", note: "Power Users", time: "1h ago", dot: "bg-emerald-500" },
  { name: "Acme Corporation", note: "QBR Meeting", time: "2h ago", dot: "bg-emerald-500" },
  { name: "DataPrime Analytics", note: "Expansion Planning", time: "6h ago", dot: "bg-emerald-500" },
  { name: "Quantum Labs", note: "Product Demo", time: "12h ago", dot: "bg-emerald-500" },
  { name: "TechFlow Systems", note: "Support Ticket Resolved", time: "Yesterday", dot: "bg-emerald-500" },
];

// Pre-computed smooth curves for the churn prediction chart (mock data, not geographic).
const predictedPath =
  "M0,118 C40,108 70,150 110,150 C150,150 180,128 220,132 C260,136 290,150 330,138 C370,126 400,96 440,100 C480,104 510,150 550,140 C590,130 620,96 660,108";
const actualPath =
  "M0,150 C40,144 70,160 110,158 C150,156 180,140 220,148 C260,156 290,162 330,158 C370,154 400,134 440,142 C480,150 510,168 550,160 C590,152 620,120 660,128";
const areaPath = predictedPath + " L660,210 L0,210 Z";

export default function PortfolioPulsePage() {
  return (
    <div className="flex h-screen bg-muted/40 text-foreground overflow-hidden">
      {/* Icon rail */}
      <aside className="hidden md:flex w-16 shrink-0 flex-col items-center justify-between border-r border-border bg-card py-4">
        <div className="flex flex-col items-center gap-2">
          {railItems.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-label={item.label}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" weight={item.active ? "fill" : "regular"} />
            </button>
          ))}
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          CS
        </div>
      </aside>

      {/* Accounts panel */}
      <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-border bg-card">
        <div className="flex items-center justify-between px-4 pt-4 pb-3">
          <h2 className="font-heading text-base font-semibold text-foreground">Accounts</h2>
          <div className="flex items-center gap-3">
            <button type="button" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              <PlusIcon className="h-4 w-4" /> New
            </button>
            <button type="button" aria-label="Collapse panel" className="text-muted-foreground hover:text-foreground">
              <SidebarSimpleIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="px-4 pb-3">
          <div className="relative">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search accounts..."
              className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 px-4 pb-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            <TargetIcon className="h-3.5 w-3.5" /> All
          </span>
          <span className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-accent">
            <WarningIcon className="h-3.5 w-3.5" /> At Risk
          </span>
          <span className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-accent">
            <SquaresFourIcon className="h-3.5 w-3.5" /> Enterprise
          </span>
        </div>
        <div className="px-4 pb-2">
          <span className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-accent">
            <HeartIcon className="h-3.5 w-3.5" /> Healthy
          </span>
        </div>

        <div className="flex items-center gap-1 px-4 pb-3">
          <span className="text-xs text-muted-foreground">Sort by:</span>
          <button type="button" className="inline-flex items-center gap-0.5 text-xs font-medium text-foreground">
            ARR <CaretDownIcon className="h-3 w-3" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {accounts.map((acct) => (
            <button
              key={acct.name}
              type="button"
              className="block w-full border-b border-border px-4 py-3 text-left transition-colors hover:bg-accent"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${acct.dot}`} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-foreground">{acct.name}</span>
                      {acct.risk && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-600">
                          <WarningIcon className="h-2.5 w-2.5" /> At Risk
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{acct.industry}</p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold text-foreground">{acct.arr}</p>
                  <p className="text-xs text-muted-foreground">{acct.activity}</p>
                </div>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
                <div className={`h-1 rounded-full ${acct.color}`} style={{ width: `${acct.health}%` }} />
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <span className="text-xs text-muted-foreground">8 accounts</span>
          <span className="text-xs font-semibold text-foreground">$2.06M</span>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
          <h1 className="text-sm font-medium text-foreground">Portfolio Overview</h1>
          <div className="flex h-9 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm text-muted-foreground">
            <MagnifyingGlassIcon className="h-4 w-4" />
            <span>Search...</span>
            <kbd className="ml-2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              Cmd K
            </kbd>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-6 py-6">
          {/* Heading */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground text-balance">Portfolio Pulse</h2>
              <p className="mt-1 text-sm text-muted-foreground">Executive overview of your customer portfolio</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <ClockIcon className="h-3.5 w-3.5" /> Updated just now
            </span>
          </div>

          {/* KPI cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{kpi.label}</p>
                  <kpi.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-3 font-heading text-3xl font-bold text-foreground">{kpi.value}</p>
                <p className="mt-2 flex items-center gap-1 text-xs">
                  {kpi.positive === null ? (
                    <span className="text-muted-foreground">—</span>
                  ) : (
                    <TrendUpIcon className="h-3.5 w-3.5 text-emerald-600" />
                  )}
                  <span className={kpi.positive === null ? "text-muted-foreground" : "font-medium text-emerald-600"}>
                    {kpi.delta}
                  </span>
                  <span className="text-muted-foreground">{kpi.deltaNote}</span>
                </p>
              </div>
            ))}
          </div>

          {/* Chart + at risk */}
          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Churn chart */}
            <div className="rounded-lg border border-border bg-card p-5 xl:col-span-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Churn Prediction Radar</h3>
                  <p className="text-xs text-muted-foreground">12-month forecast vs actual</p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary" /> Predicted
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" /> Actual
                  </span>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <div className="flex flex-col justify-between py-1 text-[10px] text-muted-foreground">
                  <span>4%</span>
                  <span>3%</span>
                  <span>2%</span>
                  <span>1%</span>
                  <span>0%</span>
                </div>
                <div className="relative flex-1">
                  <svg viewBox="0 0 660 210" preserveAspectRatio="none" className="h-56 w-full">
                    <defs>
                      <linearGradient id="churnArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[0, 52, 105, 157, 210].map((y) => (
                      <line key={y} x1="0" y1={y} x2="660" y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />
                    ))}
                    <path d={areaPath} fill="url(#churnArea)" />
                    <path d={actualPath} fill="none" stroke="oklch(0.7 0.15 155)" strokeWidth="2.5" strokeLinecap="round" />
                    <path d={predictedPath} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                    {months.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Accounts at risk */}
            <div className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-md bg-red-500/10 text-red-600">
                  <WarningIcon className="h-4 w-4" weight="fill" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Accounts at Risk</h3>
                  <p className="text-xs text-muted-foreground">2 accounts need attention</p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {atRisk.map((acct) => (
                  <div key={acct.name} className="flex items-center justify-between rounded-md bg-muted/60 px-3 py-2.5">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{acct.name}</p>
                      <p className="text-xs text-muted-foreground">{acct.activity}</p>
                    </div>
                    <span className="rounded bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-600">
                      {acct.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent activity */}
          <div className="mt-6 rounded-lg border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <TrendUpIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Recent Activity</h3>
                  <p className="text-xs text-muted-foreground">Latest touchpoints across your portfolio</p>
                </div>
              </div>
              <button type="button" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                View all <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              {recentActivity.map((item) => (
                <div key={item.name} className="rounded-md border border-border bg-background p-3">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <span className={`h-2 w-2 rounded-full ${item.dot}`} /> {item.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
