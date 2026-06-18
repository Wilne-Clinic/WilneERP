"use client";

import React, { useEffect } from "react";
import { IEmployeeFormData, serializeEmployeeData } from "@/features/hr/components/EmployeeDetail";

interface IStatefulFormProps {
  initialData: Record<string, any>;
  getCurrentData: () => IEmployeeFormData
  updateTick: number;
  onChanged: (isChanging: boolean) => void;
  children: React.ReactNode;
}

export const StatefulForm = ({ initialData, getCurrentData, updateTick, onChanged, children }: IStatefulFormProps) => {
  useEffect(() => {
    const initialStringified = JSON.stringify(initialData);
    const currentLiveValues = getCurrentData();
    const liveSerialized = serializeEmployeeData(currentLiveValues);
    const isChanging = JSON.stringify(liveSerialized) !== initialStringified;
    onChanged(isChanging);
  }, [initialData, getCurrentData, updateTick, onChanged]);

  return (
    <div className="w-full h-auto space-y-0">
      {children}
    </div>
  );
};
