import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { statusStyles } from "@/components/ui/badge/status-badge";
import type { Organization } from "../hook/use-get-all-organization.hook";
import { useUpdateOrganization, STATUS_OPTION } from "../hook/use-update-organization.hook";

type Props = {
    open: boolean;
    organization: Organization | null;
    onOpenChange: (open: boolean) => void;
};

export function ChangeStatusDialog({
    open,
    organization,
    onOpenChange,
}: Props) {
    let {  updateOrganization, isPending } = useUpdateOrganization()
    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {isPending ? 'Changing Status' : "Change Status"}
                    </DialogTitle>

                    <DialogDescription>
                        Select a new status  
                    </DialogDescription>
                </DialogHeader>

                {/* Partner list */}
                <div className="max-h-64 overflow-y-auto p-1 flex gap-2 flex-col">
                    {STATUS_OPTION
                        .map((pri) => {
                            return (
                                <button
                                    key={pri.label}
                                    type="button"

                                    onClick={async () => {
                                        await updateOrganization(
                                            {
                                                id: organization?.id!,
                                        body: {
                                            status: pri.label
                                        }
                                            }
                                        )
                                        onOpenChange(false)
                                    }
                                    }

                                    className={statusStyles[pri.label?.toLowerCase()] + " rounded"}
                                >

                                    {pri?.label}
                                </button>
                            )
                        }
                        )
                    }
                </div>
            </DialogContent>
        </Dialog>
    );
}