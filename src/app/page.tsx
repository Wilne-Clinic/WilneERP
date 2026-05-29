import Link from "next/link";
import { SquaresFour, ChartLineUp, ArrowRight } from "@phosphor-icons/react/dist/ssr";

const samples = [
  {
    href: "/sample/s1",
    label: "S1 — Clinic Operations Dashboard",
    description: "The Wilne Clinic ERP overview with KPIs, departments, and recent activity.",
    icon: SquaresFour,
  },
  {
    href: "/sample/s2",
    label: "S2 — Portfolio Pulse",
    description: "Executive customer-portfolio analytics with accounts list, KPIs, and churn radar.",
    icon: ChartLineUp,
  },
];

export default function SampleIndexPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10">
          <p className="text-sm font-medium text-primary mb-2">WilneERP</p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance">
            UI Sample Gallery
          </h1>
          <p className="mt-3 text-muted-foreground leading-relaxed text-pretty">
            Preview the design mockups used to align on the look and feel of the Business Management System.
          </p>
        </header>

        <div className="grid gap-4">
          {samples.map((sample) => (
            <Link
              key={sample.href}
              href={sample.href}
              className="group flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <sample.icon className="h-6 w-6" weight="duotone" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-heading font-semibold text-foreground">{sample.label}</h2>
                <p className="text-sm text-muted-foreground truncate">{sample.description}</p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
