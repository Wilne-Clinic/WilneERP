import { createService } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import HR from "./HR";
import Identities from "./Identities";

const Containers = [
  HR,
  Identities,
];

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: Containers,
});
