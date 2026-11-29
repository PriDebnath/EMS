import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { LeaveForm } from "./leave-form";
import type { User } from "@/types";
import type { Leave, LeaveResponse } from "../hook/use-get-all-leave.hook";

type LeaveDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leave?: LeaveResponse | null;
  user: User;
  // managers: Leave[]
};

export function LeaveDialog({
  open,
  onOpenChange,
  leave,
  user,
  // managers,
}: LeaveDialogProps) {
  const isEdit = !!leave;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="  overflow-y-auto ">
        <DialogHeader>
          <DialogTitle>
            {isEdit
              ? "Edit Leave"
              : "Create Leave"}
          </DialogTitle>

          <DialogDescription>
            {isEdit
              ? "Update leave information."
              : "Fill in the details to create a new leave."}
          </DialogDescription>
        </DialogHeader>

        <LeaveForm
          leave={leave}
                  user={user}
          // managers={managers}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}