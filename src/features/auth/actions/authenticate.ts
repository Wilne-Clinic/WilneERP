"use server";

import { createEmployee } from "@/services/HR/commands/CreateEmployee";
import { getByEmail } from "@/services/HR/projections/EmployeeProfiles/qr/getByEmail";
import { initiateIdentity } from "@/services/Identities/commands/InitiateIdentity";
import { hashPassword } from "@/services/Identities/core/password";
import { service } from "@/services/service";

export type AuthenticateParams = {
  email: string;
  password: string;
};

export type AuthenticateResult = {
  success: true;
} | {
  success: false;
};

export const authenticateAction = async (
  params: AuthenticateParams,
): Promise<AuthenticateResult> => {

  const employee = await getByEmail({ email: params.email });

  console.log(employee);

  // NOT yet finished

  return { success: false };
}
