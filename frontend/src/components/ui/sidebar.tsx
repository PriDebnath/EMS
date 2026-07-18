
import { motion } from "framer-motion";
import { useState, Fragment } from "react";
import { ArrowBigLeft, Building2, ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { Home, Book, BarChart } from "lucide-react";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import { useNavigate } from "@tanstack/react-router";
import type { Employee } from "@/types"


export default function Sidebar() {
    const navigate = useNavigate();
    const { token, clearToken } = useAuthStore();
    const user: Employee = parseJwt(token)
    const notEmployee = user?.role === 'HR_MANAGER' || user?.role === 'SUPER_ADMIN'
    console.log({ user });
    const PAGE_ITEMS = {
        Dashboard: "Dashboard",
        "Employee Management": "Employee Management",
        "Organizational Hierarchy": "Organizational Hierarchy",
        "Profile": "Profile",
    } as const;

    const NAVIGATION_ITEMS = [
        ...(notEmployee
            ? [
                { id: PAGE_ITEMS.Dashboard, icon: Home },
                { id: PAGE_ITEMS["Employee Management"], icon: Book },
                {
                    id: PAGE_ITEMS["Organizational Hierarchy"],
                    icon: BarChart,
                },
            ]
            : []),

        { id: PAGE_ITEMS["Profile"], icon: BarChart },
    ];
    const [active, setActive] = useState("home");
    const [expanded, setExpanded] = useState(true);
    const handleNavClick = (id: string) => {
        setActive(id);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <Fragment>
            {/* Desktop */}
            <nav
                className={
                    "hidden lg:flex h-screen bg-neutral-900 border-r border-neutral-800 flex-col justify-between py-4 " +
                    (expanded ? "w-56" : "w-16")
                }
            >
                <div>
                    {/* Header */}
                    <div className="flex items-center justify-between px-3 pb-6 border-b border-neutral-800 ">
                        {expanded && (
                            <div className="flex items-center gap-2">
                                <Building2 className="w-6 h-6 text-white" />
                                <span className="font-semibold text-white">
                                    EMS
                                </span>
                            </div>
                        )}

                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="rounded-lg bg-neutral-800 p-1.5 hover:bg-neutral-700"
                        >
                            {expanded ? (
                                <ChevronLeft className="w-5 h-5 text-white" />
                            ) : (
                                <ChevronRight className="w-5 h-5 text-white" />
                            )}
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-2 p-2 ">
                        {NAVIGATION_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive = active === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleNavClick(item.id)}
                                    className="relative flex items-center gap-3 rounded-xl px-3 py-2 text-left"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-pill-desktop"
                                            className="absolute inset-0 rounded-xl bg-neutral-800"
                                            transition={{
                                                type: "spring",
                                                stiffness: 300,
                                                damping: 25,
                                            }}
                                        />
                                    )}

                                    <Icon className="relative z-10 h-5 w-5 shrink-0 text-white" />

                                    {expanded && (
                                        <span className="relative z-10 text-sm text-white">
                                            {item.id}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-neutral-800 p-2">
                    <button
                        onClick={() => {
                            clearToken();
                            navigate({ to: "/auth/sign-in" });
                        }}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-red-400 transition hover:bg-red-500/10"
                    >
                        <LogOut className="h-5 w-5 shrink-0" />
                        {expanded && <span>Logout</span>}
                    </button>
                </div>
            </nav>

            {/* for TABLET  */}
            <nav className="hidden md:flex lg:hidden h-screen w-16 bg-neutral-900 border-r border-neutral-800 flex-col justify-between py-4">
                <div>
                    {/* Header */}
                    <div className="flex justify-center pb-6 border-b border-neutral-800 ">
                        <Building2 className="w-6 h-6 text-white" />
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col items-center gap-2 py-2">
                        {NAVIGATION_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive = active === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleNavClick(item.id)}
                                    className="relative p-3 rounded-xl"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-pill-tablet"
                                            className="absolute inset-0 rounded-xl bg-neutral-800"
                                            transition={{
                                                type: "spring",
                                                stiffness: 300,
                                                damping: 25,
                                            }}
                                        />
                                    )}

                                    <Icon className="relative z-10 h-5 w-5 text-white" />
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-neutral-800 pt-3 flex justify-center">
                    <button
                        onClick={() => {
                            clearToken();
                            navigate({ to: "/auth/sign-in" });
                        }}
                        className="rounded-xl p-3 text-red-400 hover:bg-red-500/10"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </nav>

            {/* for MOBILE  */}
            <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between px-4 z-50">
                <div className="flex items-center gap-2">
                    <Building2 className="w-6 h-6 text-white" />
                    <span className="font-semibold text-white">
                        EMS
                    </span>
                </div>

                <button
                    onClick={() => {
                        clearToken();
                        navigate({ to: "/auth/sign-in" });
                    }}
                    className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </header>

            <nav className="fixed md:hidden bottom-0 left-0 right-0 bg-neutral-900 border-t border-neutral-800 flex justify-around py-3 z-50">
                {NAVIGATION_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className="relative flex flex-col items-center gap-1 p-2"
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-pill-mobile"
                                    className="absolute inset-0 rounded-lg bg-neutral-800"
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 25,
                                    }}
                                />
                            )}

                            <Icon className="relative z-10 h-5 w-5 text-white" />

                            <span className="relative z-10 text-[10px] text-white">
                                {item.id.split(" ")[0]}
                            </span>
                        </button>
                    );
                })}
            </nav>
        </Fragment>
    );
}