"use server";

import { createEmployee } from "@/services/HR/commands/CreateEmployee";
import { initiateIdentity } from "@/services/Identities/commands/InitiateIdentity";
import { hashPassword } from "@/services/Identities/core/password";
import { service } from "@/services/service";

export type CreateFirstUserParams = {
  name: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  mobile?: string;
  position?: string;
};

export type CreateFirstUserResult = {
  success: true;
} | {
  success: false;
};

export const createFirstUserAction = async (
  params: CreateFirstUserParams,
): Promise<CreateFirstUserResult> => {
  try {
    const employee = createEmployee({
      payloads: {
        name: params.name,
        email: params.email,
        firstname: params.firstName || null,
        lastname: params.lastName || null,
        mobile: params.mobile || null,
        position: params.position || null,
        address: null,
        birthdate: null,
        citizenID: null,
        compensation: null,
        departmentID: null,
        gender: null,
        leaveAllowances: null,
        managerID: null,
        marital: null,
        nationality: null,
        passport: null,
        personalEmail: null,
        personalMobile: null,
        status: "Active",
      },
      _version: 0,
      _createdBy: "_SYSTEM",
    });
    await service.dispatch(employee);

    const hashed = await hashPassword(params.password);

    const identity = initiateIdentity({
      payloads: {
        employeeID: employee.aggregateID,
        hashed,
        forceReset: false,
        roles: ["Administrator", "Employee"],
      },
      _version: 0,
      _createdBy: "_SYSTEM",
      _metadata: {
        sendEmail: false,
      },
    });
    await service.dispatch(identity);

    await new Promise((resolve) => setTimeout(resolve, 350));

    return { success: true };
  } catch (error) {
    console.error("[v0] The CreateFirstUser process failed:", error);
    return { success: false };
  }
};
