"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { createDepartmentAction } from "@/features/hr/actions/createDepartmentAction";

interface CreateDepartmentSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: (department: { _id: string; name: string }) => void;
}

export function CreateDepartmentSheet({
  open,
  onOpenChange,
  onCreated,
}: CreateDepartmentSheetProps) {
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return;

    setIsSaving(true);
    try {
      const result = await createDepartmentAction({ name: name.trim() });

      if (result.success) {
        onCreated?.({ _id: result._id, name: name.trim() });
        setName("");
        onOpenChange(false);
      } else {
        console.error("Failed to create department");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscard = () => {
    setName("");
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Create Department</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-auto p-6 space-y-4">
          <FormField label="Name" required>
            <Input
              placeholder="Department name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </FormField>

          {/* Manager field - placeholder for future */}
          <FormField label="Manager">
            <Input
              placeholder="Select manager"
              disabled
            />
          </FormField>

          {/* Description field */}
          <FormField label="Description">
            <Input
              placeholder="Description"
              disabled
            />
          </FormField>
        </div>

        <SheetFooter>
          <Button onClick={handleSave} disabled={isSaving || !name.trim()}>
            {isSaving ? "Saving..." : "Save"}
          </Button>
          <Button variant="secondary" onClick={handleDiscard} disabled={isSaving}>
            Discard
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
