import type { Metadata } from "next";
import { InitiateUserForm } from "@/features/admin/identities/InitiateUserForm";

export const metadata: Metadata = {
  title: "Initiate Identity — WilneERP Admin",
  description: "Create a new staff identity in INITIAL status.",
};

export default function InitiateIdentityPage() {
  return (
    <div className="flex flex-1 items-start justify-center px-4 py-12">
      <div className="w-full max-w-md flex flex-col gap-8">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-heading text-2xl font-semibold text-foreground text-balance">
            Initiate staff identity
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Register a new staff member. They will receive an onboarding email
            to complete their account setup.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <InitiateUserForm />
        </div>
      </div>
    </div>
  );
}
