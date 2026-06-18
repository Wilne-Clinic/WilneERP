import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <span className="text-sm text-muted-foreground">Forgot password?</span>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            <Button type="button" className="mt-1 w-full">
              Sign in
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-center text-sm text-muted-foreground">
            {"Don't have an account? "}
            <span className="font-medium text-card-foreground">Sign up</span>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
};

export default SignInPage;
