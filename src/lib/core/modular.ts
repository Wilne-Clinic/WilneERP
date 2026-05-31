// src/lib/core/modular.ts

import { INavigationLink, INavigationSection } from "./navigation";

export interface IModular {
  key: string;
  navigations: Array<INavigationLink | INavigationSection>;
}
