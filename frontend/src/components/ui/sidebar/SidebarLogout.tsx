import { LogOut } from "lucide-react";

type Props = {
    collapsed?: boolean;
    mobile?: boolean;
    onLogout: () => void;
};

export function SidebarLogout({
    collapsed,
    mobile,
    onLogout,
}: Props) {
    return (
        <button
            onClick={onLogout}
            className={
                mobile
                    ? "rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                    : "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-red-400 hover:bg-red-500/10"
            }
        >
            <LogOut className="h-5 w-5" />

            {!collapsed && !mobile && (
                <span>Logout</span>
            )}
        </button>
    );
}