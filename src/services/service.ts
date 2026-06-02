import { createService, remap } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import HR from "./HR";

const Containers = [
  HR,
];

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: Containers,
});
