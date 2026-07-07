// src/services/Workdays/core/AttendanceActivities/requestActivity.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { generateCode } from "@/lib/generateCode";
import { IAttendanceActivities, LifetimeSeconds, StateType } from "./schema";

const ActivityIDLength = 6;

export type RequestActivityParams = {
  employeeID: string;
  name: string;
};

export type RequestActivityResult = {
  _id: string;
  expiresAt: Date;
};

export const requestActivity = async (
  params: RequestActivityParams,
): Promise<RequestActivityResult> => {
  const StateStore = await connectStateStore<IAttendanceActivities>(StateType);
  let item: IAttendanceActivities | null = null;
  let activityID: string | null = null;

  item = await StateStore.findOne({ employeeID: params.employeeID });

  if (item) {
    const isExpired = Date.now() > new Date(item.expiresAt).getTime();

    if (isExpired) {
      await StateStore.deleteOne({ _id: item._id });
      item = null;
    } else {
      return {
        _id: item._id,
        expiresAt: item.expiresAt,
      };
    }
  }

  do {
    activityID = generateCode(ActivityIDLength);
    item = await StateStore.findOne({ _id: activityID });
  } while (item !== null);

  const data: IAttendanceActivities = {
    _id: activityID,
    employeeID: params.employeeID,
    name: params.name,
    failedAttempts: 0,
    expiresAt: new Date(Date.now() + (LifetimeSeconds * 1000)),
  };

  await StateStore.insertOne(data);

  return {
    _id: data._id,
    expiresAt: data.expiresAt,
  };
};
