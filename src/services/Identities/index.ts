// src/services/Identities/index.ts

import { IServiceContainer, remap } from "atomservices";
import * as CommandHandlers from "./commands";
import * as Projections from "./projections";
// import * as Reactions from "./reactions";
import { AggregateType } from "./types";

const ServiceContainer: IServiceContainer = {
  aggregateType: AggregateType,
  CommandHandlers: remap(CommandHandlers),
  Projections: remap(Projections),
  Reactions: [] // remap(Reactions),
};

export default ServiceContainer;
