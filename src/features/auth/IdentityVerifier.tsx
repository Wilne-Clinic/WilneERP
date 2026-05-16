"use client";

import { useState } from "react";

export function IdentityVerify(props: {
  account: {
    aggregateID: string;
    name: string;
    email: string;
    mobile: string;
  };
  onVerified: () => void;
}) {

  return (
    <>Identity Verifier</>
  );
}
