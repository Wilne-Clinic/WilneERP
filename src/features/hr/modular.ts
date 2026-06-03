import { IModular } from "@/lib/core/modular";

export const HRModular: IModular = {
  key: "hr",
  navigations: [
    { key: "employees", type: "link", href: "/hr/employees" },
    { key: "departments", type: "link", href: "/hr/departments" },
    {
      key: "reports", type: "section", children: [
        { key: "attendants", type: "link", href: "/hr/reports/attendants" },
        { key: "compensation", type: "link", href: "/hr/reports/compensation" }
      ]
    }
  ],
};
