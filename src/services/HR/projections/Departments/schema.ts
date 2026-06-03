// src/services/HR/projections/Departments/schema.ts

export const StateType = "Departments";

export interface IDepartment {
  _id: string;
  name: string;
  managerID: string | null;
  description: string | null;

  _version: number;
  _createdAt: Date;
  _updatedAt: Date;
  _createdBy: string;
  _updatedBy: string;
}
