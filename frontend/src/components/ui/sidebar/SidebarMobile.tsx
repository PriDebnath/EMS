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

export function SidebarMobile({
  pathname,
  items,
  onLogout,
}: Props) {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-b border-neutral-800 bg-neutral-900 px-4 md:hidden">
        <SidebarLogo />

        <div className="flex items-center">
          <SidebarThemeToggle collapsed />
                  <SidebarColorThemeToggle collapsed/>
                  <SidebarFontToggle collapsed/>
        
          <SidebarLogout
            mobile
            onLogout={onLogout}
          />
        </div>

      </header>

      <nav className="fixed overflow-x-auto bottom-0 left-0 right-0 z-50 flex justify-around border-t border-neutral-800 bg-neutral-900 py-3 md:hidden">
        <SidebarNav
          items={items}
          pathname={pathname}
          mobile
          layoutId="mobile-nav"
        />
      </nav>
    </>
  );
}