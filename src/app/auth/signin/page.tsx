import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SignInForm } from "@/features/auth/components/SignInForm";

const SignInPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card size="default" className="w-full max-w-sm [--card-spacing:--spacing(8)]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
            Welcome back
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-pretty">
            Sign in to your account to continue
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SignInForm />
        </CardContent>
      </Card>
    </main>
  );
};

export default SignInPage;
