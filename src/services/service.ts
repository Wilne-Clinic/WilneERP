import { createService } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import HR from "./HR";
import Identities from "./Identities";
import Workdays from "./Workdays";

const Containers = [
  HR,
  Identities,
  Workdays,
];

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: Containers,
});
