import { createService, remap } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import * as UsersProjection from "./Users/projections";

export const service = createService({
  EventStore: createEventStore(),
  Projections: [
    ...remap(UsersProjection),
  ],
  Reactions: [],
});
