"use server";

import { listPersonalProfiles } from "@/services/HR/projections/PersonalProfiles/qr/listPersonalProfiles";

export const getAllEmployeesAction = async () => {
  const personals = await listPersonalProfiles();

  return personals;
};
