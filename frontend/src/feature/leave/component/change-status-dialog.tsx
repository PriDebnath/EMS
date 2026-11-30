import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
// import { useAuthStore } from "@/feature/auth/store/auth.store";
import { parseJwt } from "@/lib/utils";
// import type { User } from "@/lib/types";
 import { STATUS_OPTION, useChangeLeaveStatus } from "../hook/use-change-leave-status.hook";
import type { User } from "@/types";
import type { LeaveResponse } from "../hook/use-get-all-leave.hook";
// import { useChangeLeaveStatus } from "@/hook/use-update-user.hook";
import { statusStyles } from "@/components/ui/badge/status-badge";

type Props = {
    open: boolean;
    leave: LeaveResponse | null;
    onOpenChange: (open: boolean) => void;
};

export function ChangeStatusDialog({
    open,
    leave,
    onOpenChange,
}: Props) {
    let {  updateLeave, isPending } = useChangeLeaveStatus()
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
                                        await updateLeave(
                                            {
                                                id: leave?.leave
                                                ?.id!,
                                                type: pri.label,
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