"use client";

import { useState, useEffect } from "react";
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

  useEffect(() => {
    getAllEmployeesAction().then((vals) => {
      setList(vals.map(({ _id, name }) => ({ _id, name })))
    });
  }, []);

  const options = list.filter((e) => !excludeID.includes(e._id));
  const isEmpty = options.length === 0;

  return (
    <Select
      value={value}
      disabled={isEmpty}
      onValueChange={(v) => {
        if (v) onChange(v);
      }}
    >
      <SelectTrigger>
        <SelectValue
          className={className}
          placeholder={isEmpty ? "None" : placeholder}
        />
      </SelectTrigger>
      <SelectContent>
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
