import { ChevronLeft, ChevronRight } from "lucide-react";

import { SidebarLogo } from "./SidebarLogo";
import { SidebarNav } from "./SidebarNav";
import { SidebarLogout } from "./SidebarLogout";
import type { NavigationItem } from "./types";
import { SidebarThemeToggle } from "./SidebarThemeToggle";
import { motion } from "framer-motion";
import { SidebarFontToggle } from "./SidebarFontToggle";
import { SidebarColorThemeToggle } from "./SidebarColorThemeToggle";

type Props = {
  expanded: boolean;
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  pathname: string;
  items: NavigationItem[];
   onLogout: () => void;
};

export function SidebarDesktop({
  expanded,
  setExpanded,
  pathname,
  items,
   onLogout,
}: Props) {
  return (
    <motion.nav
          layoutId={'layobutId'}
        //   className="absolute inset-0 rounded-xl bg-primary"
          transition={{
            type: "spring",
            stiffness: 600,
            damping: 25,
          }}
      className={`hidden lg:flex h-screen bg-neutral-900 border-r border-neutral-800 flex-col justify-between py-4 ${
        expanded ? "w-68" : "w-16"
      }`}
    >
      <div>
        <div className="flex items-center justify-between px-3 pb-6 border-b border-neutral-800">
          <SidebarLogo collapsed={!expanded} />

          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="rounded-lg bg-neutral-800 p-1.5 hover:bg-neutral-700"
          >
            {expanded ? (
              <ChevronLeft className="h-5 w-5 text-white" />
            ) : (
              <ChevronRight className="h-5 w-5 text-white" />
            )}
          </button>
        </div>

        <div className="flex flex-col gap-2 p-2">
          <SidebarNav
            items={items}
            pathname={pathname}
            expanded={expanded}
            layoutId="desktop-nav"
           />
        </div>
      </div>

      <div className="border-t border-neutral-800 p-2">
        <SidebarThemeToggle collapsed={!expanded}/>
                          <SidebarColorThemeToggle collapsed={!expanded}/>
        <SidebarFontToggle collapsed={!expanded}/>
       <SidebarLogout
          collapsed={!expanded}
          onLogout={onLogout} 
          />
      </div>
    </motion.nav>
  );
}