import { WorkingHours } from "@/services/HR/projections/EmployeeProfiles/schema";

export const isTimeLate = (params: {
  timezone: string;
  workingHours: WorkingHours;
}) => {

  return false;
};
