"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface IIdentityResolverProps {
  onResolved: (identity: {
    _id: string;
    email: string;
    mobile: string;
    name: string;
    status: "INITIAL" | "ACTIVE";
  }) => void;
}

export function IdentityResolver(props: IIdentityResolverProps) {
  const [value, setValue] = useState("");

  return (
    <div className="w-full max-w-sm flex flex-col gap-8 md:pb-16 pb-12">

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
          Hello,
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Enter your email address or mobile number to continue.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="identifier" className="text-sm font-medium text-foreground">
            Email or Mobile Number
          </Label>
          <Input
            id="identifier"
            type="text"
            inputMode="email"
            autoComplete="email"
            autoFocus
            placeholder="you@example.com"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>

        <Button type="button" className="w-full" size="lg">
          Continue
        </Button>
      </div>

    </div>
  );
}
