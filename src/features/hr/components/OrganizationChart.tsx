"use client";

import { NetworkIcon } from "lucide-react";
import { useEmployees } from "@/features/hr/hooks/useHrData";
import { cn } from "@/lib/utils";

interface IOrganizationChartProps {
  employeeID?: string;
  name: string;
  position?: string;
  managerID?: string;
}

export const OrganizationChart = ({ employeeID, name, position, managerID }: IOrganizationChartProps) => {
  const { employees } = useEmployees();

  const manager = managerID ? employees.find((e) => e._id === managerID) : undefined;
  const reports = employeeID
    ? employees.filter((e) => e.managerID === employeeID)
    : [];

  return (
    <div>
      <div className="mb-3 flex items-center justify-between border-b border-border pb-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Organization Chart
        </h2>
        <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
          <NetworkIcon className="size-3.5" />
          Reporting line
        </span>
      </div>

      <div className="flex flex-col items-center">
        {/* Manager on top — blank placeholder labeled "Manager" when none */}
        <OrganizationBox name={manager?.name ?? null} role={manager?.position ?? "Manager"} />

        <Connector />

        {/* Current employee */}
        <OrganizationBox name={name || "—"} role={position || "No position"} current />

        {/* Direct reports — responsive grid that wraps cleanly for many reports */}
        {reports.length > 0 && (
          <>
            <Connector />
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {reports.map((r) => (
                <OrganizationBox key={r._id} name={r.name} role={r.position ?? "No position"} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const Connector = () => (<div className="h-5 w-px bg-border" aria-hidden="true" />);

const OrganizationBox = ({
  name,
  role,
  current,
}: {
  name: string | null;
  role: string;
  current?: boolean;
}) => {
  const empty = !name;
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col items-center rounded-md border px-4 py-2 text-center",
        current
          ? "border-primary bg-accent/40"
          : empty
            ? "border-dashed border-border bg-transparent"
            : "border-border bg-card",
      )}
    >
      {empty ? (
        <p className="text-sm font-medium text-muted-foreground">{role}</p>
      ) : (
        <>
          <p
            className={cn(
              "w-full truncate text-sm font-semibold",
              current ? "text-foreground" : "text-primary",
            )}
          >
            {name}
          </p>
          <p className="w-full truncate text-xs text-muted-foreground">{role}</p>
        </>
      )}
    </div>
  );
};
