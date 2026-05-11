import { createService, remap } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import Users from "./Users";

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: [Users],
});
