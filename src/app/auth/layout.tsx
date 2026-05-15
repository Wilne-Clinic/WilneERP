import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In — WilneERP",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="mb-8 flex flex-col items-center gap-1">
        <span className="font-heading text-xl font-semibold tracking-tight text-foreground">
          Wilne ERP
        </span>
        <span className="text-xs text-muted-foreground uppercase tracking-widest">
          Clinic Management System
        </span>
      </div>
      {children}
    </div>
  );
}
