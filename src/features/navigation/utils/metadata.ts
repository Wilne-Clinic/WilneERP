"use client";

import {
  FolderUserIcon,
  Icon,
} from "@phosphor-icons/react";

export interface INavUserType {
  _id: string;
  email: string;
  name: string;
  roles: string[];
  permissions: Record<string, number>;
}

export interface INavigation {
  label: string;
  title: string;
  icon: Icon;
  href: string;
  children?: INavigation[];
  badge?: number | string;
}

export interface INavSection {
  title: string;
  items: INavigation[];
}

export const NavigationSections: INavSection[] = [{
  title: "HR",
  items: [{
    label: "Employees",
    title: "Employees",
    icon: FolderUserIcon,
    href: "/hr/employees",
  }],
}];
