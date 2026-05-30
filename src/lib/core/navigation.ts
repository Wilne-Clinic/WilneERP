// src/lib/core/navigation.ts

export interface IModularNavigation {
  key: string;
  label: string;
  navigations: Array<INavigationLink | INavigationSection>;
}

export interface INavigationLink {
  key: string;
  type: "link";
  href: string;
}

export interface INavigationSection {
  key: string;
  type: "section";
  children: INavigationLink[];
}
