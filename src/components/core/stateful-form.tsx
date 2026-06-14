// src/components/core/stateful-form.tsx
"use client";

import React, { useEffect } from "react";

interface IStatefulFormProps<T> {
  initialData: Record<string, any>;
  getCurrentData: () => T;
  serializeData: (data: T) => Record<string, any>;
  onChanged: (isChanging: boolean) => void;
  children: React.ReactNode;
  revision: number;
}

export function StatefulForm<T>({ initialData, getCurrentData, serializeData, onChanged, children, revision }: IStatefulFormProps<T>) {

  useEffect(() => {
    const initialStringified = JSON.stringify(initialData);
    const currentData = getCurrentData();
    const serializedData = serializeData(currentData);
    const isChanging = JSON.stringify(serializedData) !== initialStringified;
    onChanged(isChanging);
  }, [initialData, getCurrentData, serializeData, onChanged, revision]);

  return (
    <>
      {children}
    </>
  );
}
