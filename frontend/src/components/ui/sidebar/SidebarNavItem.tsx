import { motion } from "framer-motion";
import type { NavigationItem } from "./types";
import { Link } from "@tanstack/react-router";

type Props = {
  item: NavigationItem;
  pathname: string;
  expanded?: boolean;
  layoutId: string;
  mobile?: boolean;
 };

export function SidebarNavItem({
  item,
  pathname,
  expanded = true,
  layoutId,
  mobile,
 }: Props) {
  const Icon = item.icon;
  const CustomIcon = item.customIcon;
const isActive =
  pathname === item.to ||
  pathname.startsWith(`${item.to}/`);
  return (

<Link
  to={item.to}
  className="relative flex items-center gap-3 rounded-xl px-3 py-2"
>
  
      {isActive && (
        <motion.div
          layoutId={layoutId}
          className="absolute inset-0 rounded-xl bg-primary"
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 25,
          }}
        />
      )}

{
  Icon && (
          <Icon className="relative z-10 h-5 w-5 text-white" />
  )
}
{
  CustomIcon && (
          <CustomIcon 
          className="relative z-10 h-5 w-5 text-white" 
          />
  )
}


      {mobile ? (
        // <span className="relative z-10 text-[8px] text-white">
        //   {/* {item.label.split(" ")[0]} */}
        // </span>
        <>
        </>
      ) : (
        expanded && (
          <span className="relative z-10 text-sm text-white text-nowrap">
            {item.label}
          </span>
        )
      )}
    </Link>
  );
}