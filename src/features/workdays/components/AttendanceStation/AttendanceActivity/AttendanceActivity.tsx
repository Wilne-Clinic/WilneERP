"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import { requestVerifyCodeAction } from "@/features/workdays/actions/requestVerifyCode";
import { InitialActivity } from "./InitialActivity";
import { DisplayCode } from "./DisplayCode";

interface IAttendanceActivityProps {
  now: Date;
}

type ActivityState = {
  activityID: string;
  code: string;
  expiresAt: number;
};

export const AttendanceActivity = ({ now }: IAttendanceActivityProps) => {
  const [activity, setActivity] = useState<ActivityState | null>(null);
  const [isLoading, startRequest] = useTransition();

  const secondsLeft = activity
    ? Math.max(0, Math.round((activity.expiresAt - now.getTime()) / 1000))
    : 0;

  useEffect(() => {
    if (activity === null || secondsLeft > 0) return;
    setActivity(null);
  }, [activity, secondsLeft]);

  const handleRequestActivity = (activityID: string) => {
    startRequest(async () => {
      const result = await requestVerifyCodeAction({ activityID });

      if (result.success) {
        setActivity({
          code: result.data.code,
          activityID: result.data.activityID,
          expiresAt: result.data.expiresAt,
        });
      } else {
        toast.error(result.error.message);
      }
    });
  };

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      {activity === null ? (
        <InitialActivity
          isLoading={isLoading}
          onSubmit={(activityID) => handleRequestActivity(activityID)}
        />
      ) : (
        <DisplayCode
          code={activity.code}
          activityID={activity.activityID}
          secondsLeft={secondsLeft}
          onDone={() => setActivity(null)}
        />
      )}
    </div>
  );
};
