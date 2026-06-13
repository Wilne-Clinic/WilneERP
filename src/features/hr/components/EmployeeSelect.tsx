// src/features/hr/components/EmployeeSelect.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllEmployeesAction } from "@/features/hr/actions/getAllEmployeesAction";

export interface EmployeeSelectProps {
  value: string;
  onChange: (employeeID: string) => void;
  placeholder?: string;
  excludeID?: string[];
  className?: string;
}

export function EmployeeSelect({
  value,
  onChange,
  placeholder = "Select employee",
  excludeID = [],
  className
}: EmployeeSelectProps) {
  const [list, setList] = useState<{ _id: string; name: string; }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllEmployeesAction()
      .then((vals) => {
        setList(vals.map(({ _id, name }) => ({ _id, name })))
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const options = useMemo(() => list.filter((e) => !excludeID.includes(e._id)), [list, excludeID]);
  const isEmpty = options.length === 0;
  const selectValue = value === "" ? "none" : value;
  const selected = options.find((emp) => emp._id === value);

  return (
    <Select
      value={selectValue}
      disabled={isLoading || isEmpty}
      onValueChange={(v) => {
        if (v === "none") {
          onChange("");
        } else if (v) {
          onChange(v);
        }
      }}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder={isLoading ? "Loading.." : placeholder}>
          {value && selected ? selected.name : undefined}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {!isLoading && !isEmpty && (
          <SelectItem value="none" className="text-muted-foreground italic">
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
}
