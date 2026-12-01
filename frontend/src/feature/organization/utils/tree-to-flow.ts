import { MarkerType, type Edge, type Node } from "@xyflow/react";

import type { EmployeeNodeData } from "../component/organization-tree/employee-node";

export type OrganizationEmployee = {
  id: number;
  name: string;

  role: string;

  department: string;

  designation: string;
  profileImage: string;

  children: OrganizationEmployee[];
};

type BuildOptions = {
};

const X_GAP = 320;
const Y_GAP = 320;

export function treeToFlow(
  tree: OrganizationEmployee[],
  options?: BuildOptions
) {
  const nodes: Node<EmployeeNodeData>[] = [];
  const edges: Edge[] = [];

  let nextX = 0;

  function walk(
    employee: OrganizationEmployee,
    depth: number,
    parentId?: number
  ) {
    const currentX = nextX;

    // Visit children first to calculate subtree width
    if (employee.children.length > 0) {
      const start = nextX;

      employee.children.forEach((child) =>
        walk(child, depth + 1, employee.id)
      );

      const end = nextX - X_GAP;

      nextX = Math.max(nextX, start + X_GAP);

      nodes.push({
        id: employee.id.toString(),

        type: "employee",

        position: {
          x: (start + end) / 2,
          y: depth * Y_GAP,
        },

        data: {
          ...employee,
          directReports:
            employee.children.length,
        },
      });
    } else {
      nodes.push({
        id: employee.id.toString(),

        type: "employee",

        position: {
          x: currentX,
          y: depth * Y_GAP,
        },

        data: {
          ...employee ,
          directReports:
            employee.children.length,
        },
      });

      nextX += X_GAP;
    }

    if (parentId) {
      edges.push({
        id: `${parentId}-${employee.id}`,

        source: parentId.toString(),

        target: employee.id.toString(),

        // animated: false,
         type: "smoothstep",
    animated: true,
    style: {
      stroke: "currentColor",
      strokeWidth: 2,
    },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      // color: "#6366f1",
            color: "currentColor",
      width: 20,
      height: 20,
    },
      });
    }
  }

  tree.forEach((employee) =>
    walk(employee, 0)
  );

  return {
    nodes,
    edges,
  };
}