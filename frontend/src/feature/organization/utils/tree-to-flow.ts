import type { Edge, Node } from "@xyflow/react";

import type { EmployeeNodeData } from "../component/employee-node";

export type OrganizationEmployee = {
  id: number;
  name: string;

  role: string;

  department: string;

  designation: string;

  children: OrganizationEmployee[];
};

type BuildOptions = {
  onChangeManager: (id: number) => void;
};

const X_GAP = 320;
const Y_GAP = 220;

export function treeToFlow(
  tree: OrganizationEmployee[],
  options: BuildOptions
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
          id: employee.id,
          name: employee.name,
          designation: employee.designation,
          department: employee.department,
          role: employee.role,
          directReports:
            employee.children.length,
          onChangeManager:
            options.onChangeManager,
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
          id: employee.id,
          name: employee.name,
          designation: employee.designation,
          department: employee.department,
          role: employee.role,
          directReports:
            employee.children.length,
          onChangeManager:
            options.onChangeManager,
        },
      });

      nextX += X_GAP;
    }

    if (parentId) {
      edges.push({
        id: `${parentId}-${employee.id}`,

        source: parentId.toString(),

        target: employee.id.toString(),

        animated: false,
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