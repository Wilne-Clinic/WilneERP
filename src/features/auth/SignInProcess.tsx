"use client";

import { IdentityResolver } from "./IdentityResolver";
import { IdentityVerifier } from "./IdentityVerifier";

export function SignInProcess() {

  return (
    <>
      <IdentityVerifier
        data={{
          account: {
            aggregateID: "",
            email: "panit.tuangsuwan@gmail.com",
            mobile: "",
            name: "Panit Tuangsuwan"
          },
        }}
        onVerified={() => {}}
      />
    </>
  );
}
