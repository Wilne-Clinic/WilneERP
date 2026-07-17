"use client";

import React, { useEffect } from "react";

interface IStatefulFormProps<T> {
  initialData: Record<string, any>;
  getCurrentData: () => T;
  serialize: (data: T) => Record<string, any>;
  updateTick: number;
  onChanged: (isChanging: boolean) => void;
  children: React.ReactNode;
}

export const StatefulForm = <T,>({ initialData, getCurrentData, serialize, updateTick, onChanged, children }: IStatefulFormProps<T>) => {
  useEffect(() => {
    const initialStringified = JSON.stringify(initialData);
    const currentLiveValues = getCurrentData();
    const liveSerialized = serialize(currentLiveValues);
    const isChanging = JSON.stringify(liveSerialized) !== initialStringified;
    onChanged(isChanging);
  }, [initialData, getCurrentData, serialize, updateTick, onChanged]);

  return (
    <div className="w-full h-auto space-y-0">
      {children}
    </div>
  );
};
