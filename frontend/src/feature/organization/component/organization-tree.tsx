import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import EmployeeNode from "./employee-node";

const nodeTypes = {
  employee: EmployeeNode,
};

type Props = {
  nodes: Node[];
  edges: Edge[];
};

function Tree({
  nodes,
  edges,
}: Props) {
  return (
    <div className="h-[750px] w-full rounded-xl border bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.2,
        }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        panOnDrag
        zoomOnScroll
        zoomOnPinch
        attributionPosition="bottom-left"
      >
        <Background />

        <MiniMap zoomable pannable />

        <Controls
          showInteractive={false}
        />
      </ReactFlow>
    </div>
  );
}

export function OrganizationTree(
  props: Props
) {
  return (
    <ReactFlowProvider>
      <Tree {...props} />
    </ReactFlowProvider>
  );
}