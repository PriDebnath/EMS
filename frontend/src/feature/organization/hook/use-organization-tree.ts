
import { apiClient } from "@/lib/apiClient";
import type { OrganizationEmployee } from "../utils/tree-to-flow";
  import { useMemo } from "react";

import { useQuery } from "@tanstack/react-query";


 const getOrganizationTree = () =>
  apiClient<OrganizationEmployee[]>(
    "/api/organization/tree"
  );


import { treeToFlow } from "../utils/tree-to-flow";

type Props = {
  onChangeManager: (employeeId: number) => void;
};

export function useOrganizationTree({
  onChangeManager,
}: Props) {
  const query = useQuery({
    queryKey: ["organization-tree"],

    queryFn: getOrganizationTree,
  });

  const graph = useMemo(() => {
    if (!query.data) {
      return {
        nodes: [],
        edges: [],
      };
    }

    return treeToFlow(query.data, {
      onChangeManager,
    });
  }, [query.data, onChangeManager]);

  return {
    ...query,

    nodes: graph.nodes,

    edges: graph.edges,
  };
}