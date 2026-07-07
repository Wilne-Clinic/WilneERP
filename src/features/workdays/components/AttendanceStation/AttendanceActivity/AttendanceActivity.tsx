"use client";

import { useState, useTransition } from "react";
import { InitialActivity } from "./InitialActivity";
import { requestVerifyCodeAction } from "@/features/workdays/actions/requestVerifyCode";
import { toast } from "sonner";

interface IAttendanceActivityProps {
  now: Date;
}

type ActivityState = {
  code: string;
  name: string;
  expiresAt: number;
};

export const AttendanceActivity = ({ now }: IAttendanceActivityProps) => {
  const [activity, setActivity] = useState<ActivityState | null>(null);
  const [isLoading, startRequest] = useTransition();

  const handleRequestActivity = (activityID: string) => {
    startRequest(async () => {
      const result = await requestVerifyCodeAction({ activityID });
      console.log("requestVerifyCodeAction result", result);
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
