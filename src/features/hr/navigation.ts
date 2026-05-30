import { IModularNavigation } from "@/lib/core/navigation";

export const HRNavigation: IModularNavigation = {
  key: "hr",
  label: "hr",
  navigations: [
    { key: "employees", type: "link", href: "/hr/employees" },
    { key: "bu", type: "link", href: "/hr/bu" },
    {
      key: "reports", type: "section", children: [
        { key: "attendants", type: "link", href: "/hr/reports/attendants" }
      ]
    }
  ],
}