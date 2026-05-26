// src/services/HR/projections/EmployeeProfiles/EmployeeProfileCreated.ts

import { IProjection } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IEmployeeProfileCreatedEvent } from "../../events/EmployeeProfileCreated";
import { StateType } from "./schema";

export const EmployeeProfileCreatedProjection: IProjection<IEmployeeProfileCreatedEvent> = {
  name: EventNames.EmployeeProfileCreated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

  },
}
