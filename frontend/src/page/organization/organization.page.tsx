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

// import { OrganizationTree } from "../component/organization-tree";

// import { ManagerDialog } from "../component/manager-dialog";

// import { useOrganizationTree } from "../hook/use-organization-tree";

export default function OrganizationPage() {
 
  

  // const {
  //   nodes,
  //   edges,
  //   isPending,
  //   refetch,
  // } = useOrganizationTree( );

 

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 py-12 px-6 bg-muted  ">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Organization Hierarchy
            </h1>

            <p className="text-muted-foreground">
              Visualize reporting
              relationships across the
              company.
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled
              // onClick={() =>
              //   refetch()
              // }
            >
              <RefreshCw className="mr-2 size-4" />

              Refresh
            </Button>
          </div>
        </div>

        {/* <Card className="   p-0">
          <CardContent className="p-0">
            {isPending ? (
              <div className="flex h-80 items-center justify-center">
                Loading...
              </div>
            ) : (
              <OrganizationTree
                nodes={nodes}
                edges={edges}
              />
            )}
          </CardContent>
        </Card> */}
      </div>
 
    </>
  );
}