import { useState } from "react";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import { useNavigate } from "@tanstack/react-router";

import type { Employee } from "@/types";

import {   getNavigationItems } from "./sidebar.constants";
import { SidebarDesktop } from "./SidebarDesktop";
import { SidebarTablet } from "./SidebarTablet";
import { SidebarMobile } from "./SidebarMobile";
import { useLocation } from "@tanstack/react-router";

export default function Sidebar() {
  const navigate = useNavigate();

  const { token, clearToken } = useAuthStore();

  const user = parseJwt(token) as Employee;

 let NAVIGATION_ITEMS = getNavigationItems(user)
const navigationItems = NAVIGATION_ITEMS.filter(item =>
    item.roles.includes(user.role)
);
  const [expanded, setExpanded] = useState(true);
 
  const logout = () => {
    clearToken();
    navigate({ to: "/auth/sign-in" });
  };

const location = useLocation();
 
  return (
    <>
   <SidebarDesktop
  expanded={expanded}
  setExpanded={setExpanded}
  pathname={location.pathname}
  items={navigationItems}
  onLogout={logout}
/>
      <SidebarTablet
        pathname={location.pathname}
        items={navigationItems}
         onLogout={logout}
      />

      <SidebarMobile
        pathname={location.pathname}
        items={navigationItems}
         onLogout={logout}
      />
    </>
  );
}