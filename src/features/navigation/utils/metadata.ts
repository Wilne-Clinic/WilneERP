"use client";

import {
  FolderUserIcon,
  Icon,
} from "@phosphor-icons/react";

export interface INavigation {
  label: string;
  title: string;
  icon: Icon;
  href: string;
}

export interface INavUserType {
  _id: string;
  email: string;
  name: string;
  roles: string[];
  permissions: Record<string, number>;
}

export const NavigationsMetadata: INavigation[] = [
  { label: "HR", title: "HR", icon: FolderUserIcon, href: "/hr" },
];
