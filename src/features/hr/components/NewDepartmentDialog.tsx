"use client";

import { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { NewDepartmentForm } from "./NewDepartmentForm";
import { toCommon } from "@/lib/i18n/toCommon";

interface INewDepartmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: (department: { _id: string; name: string; }) => void;
}

export const NewDepartmentDialog = ({
  open,
  onOpenChange,
  onCreated,
}: INewDepartmentDialogProps) => {
  const c = toCommon();
  const formRef = useRef<{ save: () => Promise<boolean>; reset: () => void } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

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

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      formRef.current?.reset();
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Department</DialogTitle>
        </DialogHeader>

        <NewDepartmentForm
          formRef={formRef}
          onSaveStart={() => setIsSaving(true)}
          onSaveEnd={() => setIsSaving(false)}
          onSuccess={(result) => {
            onCreated?.(result);
          }}
        />

        <DialogFooter>
          <Button variant="outline" onClick={handleDiscard} disabled={isSaving}>
            {c.actions.discard()}
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? c.actions.processing() : c.actions.save()}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
