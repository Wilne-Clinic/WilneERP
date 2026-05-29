import { createService, remap } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import Identities from "./Identities";
import HR from "./HR";

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: [HR, Identities],
});
