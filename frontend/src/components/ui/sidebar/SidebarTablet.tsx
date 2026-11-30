import { SidebarLogo } from "./SidebarLogo";
import { SidebarNav } from "./SidebarNav";
import { SidebarLogout } from "./SidebarLogout";
import type { NavigationItem } from "./types";
import { SidebarThemeToggle } from "./SidebarThemeToggle";
import { SidebarFontToggle } from "./SidebarFontToggle";
import { SidebarColorThemeToggle } from "./SidebarColorThemeToggle";

type Props = {
  pathname: string;
  items: NavigationItem[];
   onLogout: () => void;
};

export function SidebarTablet({
  pathname,
  items,
   onLogout,
}: Props) {
  return (
    <nav className="hidden md:flex lg:hidden h-screen w-16 bg-neutral-900 border-r border-neutral-800 flex-col justify-between py-4">
      <div>
        <div className="flex justify-center pb-6 border-b border-neutral-800">
          <SidebarLogo collapsed />
        </div>

        <div className="flex flex-col items-center gap-2 py-2">
          <SidebarNav
            items={items}
            pathname={pathname}
            expanded={false}
            layoutId="tablet-nav"
          />
        </div>
      </div>

      <div className="border-t border-neutral-800 pt-3 flex flex-wrap justify-center">
        <SidebarThemeToggle collapsed/>
                  <SidebarColorThemeToggle collapsed/>
        <SidebarFontToggle collapsed/>
        <SidebarLogout
          collapsed
          onLogout={onLogout}
        />
      </div>
    </nav>
  );
}