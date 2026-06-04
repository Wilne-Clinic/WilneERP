"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllEmployeesAction, EmployeeOption } from "@/features/hr/actions/getAllEmployeesAction";

export interface EmployeePickerProps {
  value: string;
  onChange: (employeeID: string) => void;
  placeholder?: string;
  /** Optionally exclude an employee from the list (e.g. self) */
  excludeID?: string;
}

export function EmployeePicker({
  value,
  onChange,
  placeholder = "Select employee",
  excludeID,
}: EmployeePickerProps) {
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);

  useEffect(() => {
    getAllEmployeesAction().then(setEmployees);
  }, []);

  const options = excludeID
    ? employees.filter((e) => e._id !== excludeID)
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
        {options.map((emp) => (
          <SelectItem key={emp._id} value={emp._id}>
            {emp.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
