// src/components/common/live-time.tsx

"use client";

import { useEffect, useState } from "react";
import { ITimeProps, Time } from "@/components/common/time";

export interface ILiveTimeProps extends Omit<ITimeProps, "value"> {}

/**
 * Self-ticking clock - re-renders every second and displays
 * the current local time via the pure Time component.
 */
export const LiveTime = (props: ILiveTimeProps) => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return <Time value={now} {...props} />;
};
