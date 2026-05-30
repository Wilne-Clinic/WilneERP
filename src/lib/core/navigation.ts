// src/lib/core/navigation.ts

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
