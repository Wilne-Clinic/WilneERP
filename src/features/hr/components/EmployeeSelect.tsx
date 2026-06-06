"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllEmployeesAction, IEmployeesListItem } from "@/features/hr/actions/getAllEmployeesAction";

export interface EmployeeSelectProps {
  value: string;
  onChange: (employeeID: string) => void;
  placeholder?: string;
  excludeID?: string[];
}

export function EmployeeSelect({
  value,
  onChange,
  placeholder = "Select employee",
  excludeID = [],
}: EmployeeSelectProps) {
  const [employees, setEmployees] = useState<IEmployeesListItem[]>([]);

  useEffect(() => {
    getAllEmployeesAction().then(setEmployees);
  }, []);

  const options = excludeID
    ? employees.filter((e) => excludeID.includes(e._id))
    : employees;

  return (
    <Select
      value={value}
      onValueChange={(v) => {
        if (v) onChange(v);
      }}
    >
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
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
