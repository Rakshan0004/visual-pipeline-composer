// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback, useMemo } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { ApiNode } from './nodes/apiNode';
import { ConditionNode } from './nodes/conditionNode';
import { TransformNode } from './nodes/transformNode';
import { MergeNode } from './nodes/mergeNode';
import { NoteNode } from './nodes/noteNode';
import { NodeConfigModal } from './nodes/NodeConfigModal';

import 'reactflow/dist/style.css';

const gridSize = 20;
const snapGrid = [gridSize, gridSize];
const proOptions = { hideAttribution: true };

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const getNodeID = useStore((state) => state.getNodeID);
    const addNode = useStore((state) => state.addNode);
    const onNodesChange = useStore((state) => state.onNodesChange);
    const onEdgesChange = useStore((state) => state.onEdgesChange);
    const onConnect = useStore((state) => state.onConnect);
    const setActiveNodeId = useStore((state) => state.setActiveNodeId);

    const nodeTypes = useMemo(() => ({
      customInput: InputNode,
      llm: LLMNode,
      customOutput: OutputNode,
      text: TextNode,
      api: ApiNode,
      condition: ConditionNode,
      transform: TransformNode,
      merge: MergeNode,
      note: NoteNode,
    }), []);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
          
          if (!reactFlowInstance) {
            return;
          }

          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          const type = event.dataTransfer.getData('application/reactflow');

          if (type) {
            const appData = JSON.parse(type);
            const nodeType = appData.nodeType;
        
              if (!nodeType) {
                return;
              }
        
              const position = reactFlowInstance.project({
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
              });

              const nodeID = getNodeID(nodeType);
              const newNode = {
                id: nodeID,
                type: nodeType,
                position,
                data: getInitNodeData(nodeID, nodeType),
              };
        
              addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onNodeClick = useCallback(
        (event, node) => {
          setActiveNodeId(node.id);
        },
        [setActiveNodeId]
    );

    return (
        <>
        <div ref={reactFlowWrapper} className="canvas-wrapper">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                connectionLineType='smoothstep'
                onNodeClick={onNodeClick}
                nodesDraggable={true}
                nodesConnectable={true}
                elementsSelectable={true}
                deleteKeyCode={['Backspace', 'Delete']}
                panOnDrag={[1, 2]}
                selectionOnDrag={false}
                zoomOnScroll={true}
                zoomOnPinch={true}
                panOnScroll={false}
                preventScrolling={true}
                defaultViewport={{ x: 0, y: 0, zoom: 1 }}
                minZoom={0.2}
                maxZoom={4}
                snapToGrid={true}
                snapGrid={snapGrid}
                fitView={false}
            >
                <Background
                  color="oklch(35% 0.012 50)"
                  gap={gridSize}
                  size={1.5}
                  variant="dots"
                />
                <Controls showInteractive={false} />
                <MiniMap
                  nodeColor={() => 'oklch(17% 0.012 48)'}
                  maskColor="oklch(11% 0.008 45 / 0.85)"
                  style={{ background: 'oklch(14% 0.010 45)' }}
                />
            </ReactFlow>
            <NodeConfigModal />
        </div>
        </>
    )
}
