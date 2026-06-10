import { IEmployeeProfile } from "./EmployeeProfiles/schema";

export interface IEmployee {
  name: string;
  mobile: string | null;
  email: string | null;
}