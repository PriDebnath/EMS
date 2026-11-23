import { motion } from "framer-motion";
import { SidebarNavItem } from "./SidebarNavItem";
import type { NavigationItem } from "./types";

type Props = {
    items: NavigationItem[];
    pathname: string;
    expanded?: boolean;
    mobile?: boolean;
    layoutId: string;
 };

export function SidebarNav(props: Props) {
    return (
        <>
            {props.items.map((item) => (
                <SidebarNavItem
                    key={item.label}
                    item={item}
                    pathname={props.pathname}
                    expanded={props.expanded}
                    mobile={props.mobile}
                    layoutId={props.layoutId}
                 />
            ))}
        </>
    );
}