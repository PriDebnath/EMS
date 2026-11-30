import { LetterP } from "@/components/custom-icon/LetterP";
import { AppleIcon, Building2 } from "lucide-react";

type Props = {
    collapsed?: boolean;
};

export function SidebarLogo({ collapsed }: Props) {
    return (
        <div className="flex items-center gap-2">
            <AppleIcon className="h-6 w-6 text-white" />

            {!collapsed && (
                <span className="font-semibold text-white">
                    EMS
                </span>
            )}
        </div>
    );
}