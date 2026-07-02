"use client";

import useSWR from "swr";

import { getMyWorkdayAction } from "@/features/workdays/actions/getMyWorkday";
import { IEmployeeWorkday } from "@/services/Workdays/projections/EmployeeWorkdays/schema";

export const MY_WORKDAY_KEY = "workdays:me";

/**
 * Live view of the signed-in employee's workday. Seeded with server-rendered
 * data, then kept fresh by polling so the In/Out/Total summary reflects
 * attendance changes (e.g. a check-in completed on the station) without a
 * manual refresh.
 */
export const useMyWorkday = (fallbackData?: IEmployeeWorkday | null) => {
  const { data, isLoading, error, mutate } = useSWR<IEmployeeWorkday | null>(
    MY_WORKDAY_KEY,
    getMyWorkdayAction,
    {
      fallbackData,
      refreshInterval: 15 * 1000,
      revalidateOnFocus: true,
    },
  );

  return { workday: data ?? null, isLoading, error, mutate };
};
