import { useState } from "react";

import {
  RefreshCw,
  Search,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { useOrganizationTree } from "@/feature/organization/hook/use-organization-tree";
import { OrganizationTree } from "@/feature/organization/component/organization-tree/organization-tree";
import { EditOrganizationForm } from "@/feature/organization/component/edit-organization-form";
import { useGetOrganization } from "@/feature/organization/hook/use-get-organization.hook";
import type { User } from "@/types";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";

// import { OrganizationTree } from "../component/organization-tree";

// import { ManagerDialog } from "../component/manager-dialog";

// import { useOrganizationTree } from "../hook/use-organization-tree";

export default function OrganizationPage() {
      const { token } = useAuthStore();
    const user: User = parseJwt(token);
  const { data,  isPending,  refetch,} = useGetOrganization(user?.organizationId! );
  
  return (
    <>
      <div className="mx-auto max-w-7xl space-y-4   py-16 md:py-4 px-6 bg-muted  ">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Organization
            </h1>

            <p className="text-muted-foreground">
            Manage Organization details.
            </p>
          </div>

        </div>

       <EditOrganizationForm organization={data!} disabled= {user?.role!='ORGANIZATION_ADMIN'} />
      </div>
 
    </>
  );
}