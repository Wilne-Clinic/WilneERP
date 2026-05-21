import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — WilneERP",
  description: "WilneERP clinic administration panel.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="h-14 border-b border-border bg-card flex items-center px-6 shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-heading text-base font-semibold text-foreground tracking-tight">
            WilneERP
          </span>
          <span className="text-border select-none">/</span>
          <span className="text-sm text-muted-foreground">Admin</span>
        </div>
      </header>
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
}
