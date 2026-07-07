"use client";

import { useState, useTransition } from "react";
import { InitialActivity } from "./InitialActivity";

interface IAttendanceProcessProps {
  now: Date;
}

type ActivityState = {
  code: string;
  name: string;
  expiresAt: number;
};

export const AttendanceProcess = ({ now }: IAttendanceProcessProps) => {
  const [activity, setActivity] = useState<ActivityState | null>(null);
  const [isLoading, startRequest] = useTransition();

  const handleRequestActivity = (activityID: string) => {
    startRequest(async () => {
      // Simulate an API call to request activity data
      await new Promise((resolve) => setTimeout(resolve, 1000));
    });
  };

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      {activity === null ? (
        <InitialActivity
          isLoading={isLoading}
          onSubmit={(activityID) => handleRequestActivity(activityID)}
        />) : (
        <></>
      )
      }
    </div>
  );
};
