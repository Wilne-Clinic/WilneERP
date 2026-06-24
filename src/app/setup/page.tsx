"use server";

import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SetupForm } from "@/features/setup/components/SetupForm";
import { countIdentities } from "@/services/Identities/projections/IdentityCredentials/qr/countIdentities";

const SetupPage = async () => {
  const count = await countIdentities();

  if (count > 0) {
    redirect("/auth/signin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card size="default" className="w-full max-w-md [--card-spacing:--spacing(8)]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
            Set up your account
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-pretty">
            Create the first user to get started
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SetupForm />
        </CardContent>
      </Card>
    </main>
  );
};

export default SetupPage;
