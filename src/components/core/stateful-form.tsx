"use client";

import React, { useEffect } from "react";
import { toUTCDateString } from "@/lib/dt";

interface IStatefulFormProps {
  initialData: Record<string, any>;
  currentData: Record<string, any>;
  onChanged: (isChanging: boolean) => void;
  children: React.ReactNode;
}

export function StatefulForm({ initialData, currentData, onChanged, children }: IStatefulFormProps) {

  useEffect(() => {
    const initialStringified = JSON.stringify(initialData);
    const dynamicComparison: Record<string, any> = {};

    Object.keys(initialData).forEach((key) => {
      const liveValue = currentData[key];

      if (typeof initialData[key] === "number") {
        dynamicComparison[key] = Number(liveValue) || 0;
      } else if (liveValue instanceof Date) {
        dynamicComparison[key] = toUTCDateString(liveValue);
      } else {
        dynamicComparison[key] = liveValue ?? "";
      }
    });
    const isChanging = JSON.stringify(dynamicComparison) !== initialStringified;
    onChanged(isChanging);
  }, [initialData, currentData, onChanged]);

  return (
    <div className="w-full h-auto space-y-0">
      {children}
    </div>
  );
}
