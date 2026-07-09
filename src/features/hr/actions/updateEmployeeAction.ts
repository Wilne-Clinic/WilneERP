"use server";

import { revalidatePath } from "next/cache";
import { ActionWithResult } from "@/features/ActionResult";
import { updateEmployee } from "@/services/HR/commands/UpdateEmployee";
import { EmployeeStatus, ICompensation, DayOfWeek, WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";
import { GenderType, MaritalStatus } from "@/services/HR/projections/PersonalProfiles/schema";
import { currentUserID, service } from "@/services/service";

export type UpdateEmployeeData = {
  _id: string;
};

export type UpdateEmployeeParams = {
  _id: string;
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

export const updateEmployeeAction = async (params: UpdateEmployeeParams): Promise<ActionWithResult<UpdateEmployeeData>> => {
  const {
    _id,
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

    // Optimistic-concurrency: target the next version of the existing aggregate.
    const { _version } = await service.getVersion(_id);

    const command = updateEmployee({
      aggregateID: _id,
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
      _version: _version + 1,
    });

    await service.dispatch(command);

    // Refresh the list and this detail page so the edits are reflected on navigation.
    revalidatePath("/hr/employees");
    revalidatePath(`/hr/employees/${_id}`);

    return {
      success: true,
      data: {
        _id: command.aggregateID,
      },
    };
  } catch (error) {
    console.error("[updateEmployeeAction] error:", error);
    return {
      success: false,
      error: {
        code: "UNKNOWN",
        message: "Could not update the employee. Please try again.",
      },
    };
  }
};
