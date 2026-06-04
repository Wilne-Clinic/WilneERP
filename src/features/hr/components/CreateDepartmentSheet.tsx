"use client";

import { useState, useRef } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { NewDepartmentForm } from "./NewDepartmentForm";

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
  const [isSaving, setIsSaving] = useState(false);
  const formRef = useRef<{ save: () => Promise<boolean>; reset: () => void } | null>(null);

  const handleSave = async () => {
    const success = await formRef.current?.save();
    if (success) {
      onOpenChange(false);
    }
  };

  const handleDiscard = () => {
    formRef.current?.reset();
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Create Department</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-auto p-6">
          <NewDepartmentForm
            formRef={formRef}
            onSaveStart={() => setIsSaving(true)}
            onSaveEnd={() => setIsSaving(false)}
            onSuccess={(result) => {
              onCreated?.(result);
            }}
            onError={() => {
              console.error("Failed to create department");
            }}
          />
        </div>

        <SheetFooter>
          <Button onClick={handleSave} disabled={isSaving}>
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
