"use client";

import useSWR from "swr";
import {
  getAllEmployeesAction,
  type IEmployeesListItem,
} from "@/features/hr/actions/getAllEmployeesAction";
import {
  getAllDepartmentsAction,
  type IDepartment,
} from "@/features/hr/actions/getAllDepartmentsAction";

/**
 * Shared SWR keys. Components that read the same list reuse one cached request
 * instead of each firing its own fetch.
 */
export const HR_EMPLOYEES_KEY = "hr:employees";
export const HR_DEPARTMENTS_KEY = "hr:departments";

/**
 * Cached list of all employees. Multiple consumers (e.g. EmployeeSelect and
 * OrganizationChart) mounted together share a single deduped request.
 */
export const useEmployees = () => {
  const { data, isLoading, error, mutate } = useSWR<IEmployeesListItem[]>(
    HR_EMPLOYEES_KEY,
    getAllEmployeesAction,
  );

  return { employees: data ?? [], isLoading, error, mutate };
};

/**
 * Cached list of all departments. `mutate` is exposed so callers can append a
 * newly created department without refetching.
 */
export const useDepartments = () => {
  const { data, isLoading, error, mutate } = useSWR<IDepartment[]>(
    HR_DEPARTMENTS_KEY,
    getAllDepartmentsAction,
  );

  return { departments: data ?? [], isLoading, error, mutate };
};
