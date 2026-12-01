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
    <div className="  w-full rounded-xl border bg-background h-[calc(100vh-80px)] ">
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

        {/* <MiniMap 
        zoomable
         pannable
         className="bg-background border-primary border-2 rounded-xl overflow-hidden"
         /> */}

        <Controls
          showInteractive={false}
            className="bg-background! border-primary! border-2 rounded-xl overflow-hidden shadow-md!"
  style={{
    color: "var(--primary)",
    fill: "var(--primary)",
    stroke: "var(--primary)",
    strokeColor: "var(--primary)",
  }}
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