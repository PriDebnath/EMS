import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { User } from "@/types";
import { OrganizationForm } from "./organization-form";
import type { Organization } from "../hook/use-get-all-organization.hook";

type OrganizationDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization?: Organization | null;
  user: User;
  // managers: Organization[]
};

export function OrganizationDialog({
  open,
  onOpenChange,
  organization,
  user,
  // managers,
}: OrganizationDialogProps) {
  const isEdit = !!organization;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="  overflow-y-auto ">
        <DialogHeader>
          <DialogTitle>
            {isEdit
              ? "Edit Organization"
              : "Create Organization"}
          </DialogTitle>

          <DialogDescription>
            {isEdit
              ? "Update organization information."
              : "Fill in the details to create a new organization."}
          </DialogDescription>
        </DialogHeader>

        <OrganizationForm
          organization={organization}
                  user={user}
          // managers={managers}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}