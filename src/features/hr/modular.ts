import { IModular } from "@/lib/core/modular";

export const HRModular: IModular = {
  key: "hr",
  navigations: [
    { key: "employees", type: "link", href: "/hr/employees" },
    { key: "bu", type: "link", href: "/hr/bu" },
    {
      key: "reports", type: "section", children: [
        { key: "attendants", type: "link", href: "/hr/reports/attendants" },
        { key: "compensation", type: "link", href: "/hr/reports/compensation" }
      ]
    }
  ],
};
