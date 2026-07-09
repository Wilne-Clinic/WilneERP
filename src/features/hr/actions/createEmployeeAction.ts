"use server";

import { revalidatePath } from "next/cache";
import { ActionWithResult } from "@/features/ActionResult";
import { createEmployee } from "@/services/HR/commands/CreateEmployee";
import { EmployeeStatus, ICompensation, DayOfWeek, WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";
import { GenderType, MaritalStatus } from "@/services/HR/projections/PersonalProfiles/schema";
import { currentUserID, service } from "@/services/service";

export type CreateEmployeeData = {
  _id: string;
};

export type CreateEmployeeParams = {
  // General
  name: string;
  email?: string;
  mobile?: string;

  // Work
  status: EmployeeStatus;
  position?: string;
  departmentID?: string;
  managerID?: string;
  timezone: number;
  officeHours?: Partial<Record<DayOfWeek, WorkingHours>>;

  // Compensation (nested: contract details + leave entitlements)
  compensation?: ICompensation;

  // Personal
  firstname?: string;
  lastname?: string;
  birthdate?: Date;
  gender?: GenderType;
  marital?: MaritalStatus;
  nationality?: string;
  citizenID?: string;
  passport?: string;
  personalEmail?: string;
  personalMobile?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    postal: string;
    country: string;
  };
};

export const createEmployeeAction = async (params: CreateEmployeeParams): Promise<ActionWithResult<CreateEmployeeData>> => {
  const {
    name,
    email,
    mobile,
    status,
    position,
    departmentID,
    managerID,
    timezone,
    officeHours,
    compensation,
    firstname,
    lastname,
    birthdate,
    gender,
    marital,
    nationality,
    citizenID,
    passport,
    personalEmail,
    personalMobile,
    address,
  } = params;

  try {
    const _createdBy = await currentUserID();
    const _version = 0;
    const command = createEmployee({
      payloads: {
        name,
        email: email ?? null,
        mobile: mobile ?? null,
        status,
        position: position ?? null,
        departmentID: departmentID ?? null,
        managerID: managerID ?? null,
        timezone,
        officeHours: officeHours ?? {},
        compensation: compensation ?? null,
        firstname: firstname ?? null,
        lastname: lastname ?? null,
        birthdate: birthdate ?? null,
        gender: gender ?? null,
        marital: marital ?? null,
        nationality: nationality ?? null,
        citizenID: citizenID ?? null,
        passport: passport ?? null,
        personalEmail: personalEmail ?? null,
        personalMobile: personalMobile ?? null,
        address: address ?? null,
      },
      _createdBy,
      _version,
    });

    await service.dispatch(command);

    revalidatePath("/hr/employees");

    return {
      success: true,
      data: {
        _id: command.aggregateID,
      },
    };
  } catch (error) {
    console.error("[createEmployeeAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not create the employee. Please try again.",
      },
    };
  }
};
