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
import { OrganizationTree } from "@/feature/organization/component/organization-tree";

// import { OrganizationTree } from "../component/organization-tree";

// import { ManagerDialog } from "../component/manager-dialog";

// import { useOrganizationTree } from "../hook/use-organization-tree";

export default function OrganizationPage() {
  const [search, setSearch] =
    useState("");

  const [selectedEmployeeId, setSelectedEmployeeId] =
    useState<number | null>(null);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  function handleChangeManager(
    id: number
  ) {
    setSelectedEmployeeId(id);

    setDialogOpen(true);
  }

  const {
    nodes,
    edges,
    isPending,
    refetch,
  } = useOrganizationTree({
    onChangeManager:
      handleChangeManager,
  });

  const filteredNodes =
    search.trim() === ""
      ? nodes
      : nodes.filter((node) =>
          node.data.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
        );

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 p-6">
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
            <div className="relative w-72">
              <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />

              <Input
                className="pl-9"
                placeholder="Search employee..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />
            </div>

            <Button
              variant="outline"
              onClick={() =>
                refetch()
              }
            >
              <RefreshCw className="mr-2 size-4" />

              Refresh
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-4">
            {isPending ? (
              <div className="flex h-[700px] items-center justify-center">
                Loading...
              </div>
            ) : (
              <OrganizationTree
                nodes={filteredNodes}
                edges={edges}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* <ManagerDialog
        open={dialogOpen}
        employeeId={
          selectedEmployeeId
        }
        onOpenChange={
          setDialogOpen
        }
      /> */}
    </>
  );
}