// src/services/service.ts

import { createService } from "atomservices";
import { createEventStore } from "@/lib/data/createEventStore";
import { resolveUserIdentity } from "@/lib/identities/resolveUserIdentity";

import HR from "./HR";
import Identities from "./Identities";
import Workdays from "./Workdays";

export const currentUserID = async (): Promise<string> => {
  const identity = await resolveUserIdentity();

  if (!identity) {
    throw new Error("User Identity could not be resolved.");
  }

  return identity.employeeID;
}

const Containers = [
  HR,
  Identities,
  Workdays,
];

export const service = createService({
  EventStore: createEventStore(),
  ServiceContainers: Containers,
});
