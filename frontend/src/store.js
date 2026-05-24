// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},
    activeNodeId: null,
    
    setActiveNodeId: (id) => {
      set({ activeNodeId: id });
    },
    
    getNodeID: (type) => {
        const state = get();
        const currentCount = state.nodeIDs[type] ?? 0;
        const nextCount = currentCount + 1;
        set((prev) => ({
          nodeIDs: { ...prev.nodeIDs, [type]: nextCount },
        }));
        return `${type}-${nextCount}`;
    },
    
    addNode: (node) => {
        set((state) => ({
          nodes: [...state.nodes, node],
        }));
    },
    
    onNodesChange: (changes) => {
      set((state) => {
        const nextNodes = applyNodeChanges(changes, state.nodes);
        const activeNodeExists = nextNodes.some((n) => n.id === state.activeNodeId);
        return {
          nodes: nextNodes,
          activeNodeId: activeNodeExists ? state.activeNodeId : null,
        };
      });
    },
    
    onEdgesChange: (changes) => {
      set((state) => ({
        edges: applyEdgeChanges(changes, state.edges),
      }));
    },
    
    onConnect: (connection) => {
      set((state) => ({
        edges: addEdge(
          {
            ...connection,
            type: 'smoothstep',
            animated: true,
            markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
          },
          state.edges
        ),
      }));
    },
    
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set((state) => ({
        nodes: state.nodes.map((node) => {
          if (node.id === nodeId) {
            return { ...node, data: { ...node.data, [fieldName]: fieldValue } };
          }
          return node;
        }),
      }));
    },
  }));
