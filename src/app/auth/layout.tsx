import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In — Wilne ERP",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-9">
      {children}
    </div>
  );
}
