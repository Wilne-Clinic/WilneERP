import { createService, remap } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";

import Identities from "./Identities";

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: [Identities],
});
