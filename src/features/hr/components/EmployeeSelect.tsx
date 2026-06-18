// src/features/hr/components/EmployeeSelect.tsx
"use client";

import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEmployees } from "@/features/hr/hooks/useHrData";

const NONE = "none";

export interface IEmployeeSelectProps {
  value: string;
  onChange: (employeeID: string) => void;
  placeholder?: string;
  excludeID?: string[];
  className?: string;
}

export const EmployeeSelect = ({
  value,
  onChange,
  placeholder = "Select employee",
  excludeID = [],
  className
}: IEmployeeSelectProps) => {
  const { employees, isLoading } = useEmployees();

  const excludeKey = excludeID.join(",");
  const options = useMemo(
    () => employees.filter((e) => !excludeID.includes(e._id)),
    [employees, excludeKey],
  );
  const isEmpty = options.length === 0;
  const selectValue = value === "" ? NONE : value;
  const selected = options.find((emp) => emp._id === value);

  return (
    <Select
      value={selectValue}
      disabled={isLoading || isEmpty}
      onValueChange={(v) => {
        if (v === NONE) {
          onChange("");
        } else if (v) {
          onChange(v);
        }
      }}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder={isLoading ? "Loading.." : placeholder}>
          {value && selected ? selected.name : "None"}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {!isLoading && !isEmpty && (
          <SelectItem value={NONE} className="text-muted-foreground italic">
            None
          </SelectItem>
        )}
        {options.map((each) => (
          <SelectItem
            key={each._id}
            value={each._id}
          >
            {each.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
