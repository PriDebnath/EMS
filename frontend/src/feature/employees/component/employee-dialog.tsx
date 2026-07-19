import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Employee } from "@/types";
import { EmployeeForm } from "./employee-form";

type EmployeeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee?: Employee | null;
  user: Employee;
  managers: Employee[]
};

export function EmployeeDialog({
  open,
  onOpenChange,
  employee,
  user,
  managers,
}: EmployeeDialogProps) {
  const isEdit = !!employee;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>
            {isEdit
              ? "Edit Employee"
              : "Create Employee"}
          </DialogTitle>

          <DialogDescription>
            {isEdit
              ? "Update employee information."
              : "Fill in the details to create a new employee."}
          </DialogDescription>
        </DialogHeader>

        <EmployeeForm
          employee={employee}
                  user={user}
          managers={managers}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}