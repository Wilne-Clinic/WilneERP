// src/services/Users/index.ts

import { IServiceContainer, remap } from "atomservices";
import * as CommandHandlers from "./commands";
import * as Projections from "./projections";
import * as Reactions from "./reactions";

const ServiceContainer: IServiceContainer = {
  aggregateType: "Users",
  CommandHandlers: remap(CommandHandlers),
  Projections: remap(Projections),
  Reactions: remap(Reactions),
};

export default ServiceContainer;
